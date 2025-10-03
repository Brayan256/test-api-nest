import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Truck } from './schemas/truck.schema';
import { CreateTruckDto } from './dto/create-truck.dto';

@Injectable()
export class TrucksService {
  constructor(
    @InjectModel(Truck.name) private truckModel: Model<Truck>,
  ) {}

  async create(userId: string, dto: CreateTruckDto) {
    try {
      return await this.truckModel.create({ ...dto, user: userId });
    } catch (e: any) {
      if (e?.code === 11000) {
        throw new ConflictException('Truck already exists');
      }
      throw e;
    }
  }

  async findAll(userId: string) {
    return this.truckModel.find({ user: userId });
  }

  async update(userId: string, id: string, dto: Partial<CreateTruckDto>) {
    return this.truckModel.findOneAndUpdate({ _id: id, user: userId }, dto, { new: true });
  }

  async remove(userId: string, id: string) {
    return this.truckModel.findOneAndDelete({ _id: id, user: userId });
  }
}
