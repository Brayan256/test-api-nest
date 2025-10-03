import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schemas/order.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
  ) {}

  async create(userId: string, dto: any) {
    return this.orderModel.create({ ...dto, user: userId });
  }

  async findAll(userId: string) {
    return this.orderModel.find({ user: userId })
      .populate('truck')
      .populate('pickup')
      .populate('dropoff');
  }

  async updateStatus(userId: string, id: string, status: string) {
    return this.orderModel.findOneAndUpdate(
      { _id: id, user: userId },
      { status },
      { new: true }
    );
  }

  async remove(userId: string, id: string) {
    return this.orderModel.findOneAndDelete({ _id: id, user: userId });
  }
}
