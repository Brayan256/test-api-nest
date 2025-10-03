import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  async findAll() {
    return this.userModel.find().select('_id email createdAt');
  }

  async findOne(id: string) {
    return this.userModel.findById(id).select('_id email createdAt');
  }
}
