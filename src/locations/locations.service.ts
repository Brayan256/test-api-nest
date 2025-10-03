import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import axios from 'axios';
import { Location } from './schemas/location.schema';

@Injectable()
export class LocationsService {
  constructor(@InjectModel(Location.name) private locModel: Model<Location>) { }

  async createFromPlace(userId: string, place_id: string) {
    const exists = await this.locModel.findOne({ user: userId, place_id });
    if (exists) return exists;

    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(place_id)}&fields=formatted_address,geometry&key=${process.env.GOOGLE_MAPS_API_KEY}`;
    const { data } = await axios.get(url);
    if (data.status !== 'OK') throw new BadRequestException(`Places API: ${data.status}`);

    const address = data.result.formatted_address;
    const { lat, lng } = data.result.geometry.location;

    try {
      return await this.locModel.create({
        user: new Types.ObjectId(userId),
        address,
        place_id,
        latitude: lat,
        longitude: lng,
      });
    } catch (e: any) {
      if (e?.code === 11000) throw new ConflictException('Location already exists');
      throw e;
    }
  }

  async findAll(userId: string) {
    return this.locModel.find({ user: new Types.ObjectId(userId) }).sort({ createdAt: -1 });
  }

  async update(userId: string, id: string, updateData: any) {
    if (updateData.place_id) {
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(updateData.place_id)}&fields=formatted_address,geometry&key=${process.env.GOOGLE_MAPS_API_KEY}`;
      const { data } = await axios.get(url);
      if (data.status !== 'OK') throw new BadRequestException(`Places API: ${data.status}`);

      updateData.address = data.result.formatted_address;
      updateData.latitude = data.result.geometry.location.lat;
      updateData.longitude = data.result.geometry.location.lng;
    }

    const updated = await this.locModel.findOneAndUpdate(
      { _id: new Types.ObjectId(id), user: new Types.ObjectId(userId) },
      updateData,
      { new: true },
    );
    if (!updated) throw new NotFoundException('Location no encontrada');
    return updated;
  }

  async remove(userId: string, id: string) {
    const deleted = await this.locModel.findOneAndDelete({
      _id: new Types.ObjectId(id),
      user: new Types.ObjectId(userId),
    });
    if (!deleted) throw new NotFoundException('Location not found');
    return deleted;
  }
}
