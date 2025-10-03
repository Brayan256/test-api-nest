import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Controller('api/users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  @Get('me') async me(@Req() req: any) {
    return this.userModel.findById(req.user.userId).select('_id email createdAt');
  }
  @Get() list() { return this.userModel.find().select('_id email createdAt'); }
}
