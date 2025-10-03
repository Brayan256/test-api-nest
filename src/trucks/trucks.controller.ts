import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TrucksService } from './trucks.service';
import { CreateTruckDto } from './dto/create-truck.dto';

@UseGuards(JwtAuthGuard)
@Controller('api/trucks')
export class TrucksController {
  constructor(private readonly trucks: TrucksService) {}

  @Post()
  create(@Req() req: any, @Body() dto: CreateTruckDto) {
    return this.trucks.create(req.user.userId, dto);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.trucks.findAll(req.user.userId);
  }

  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() body: Partial<CreateTruckDto>) {
    return this.trucks.update(req.user.userId, id, body);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this.trucks.remove(req.user.userId, id);
  }
}
