import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OrdersService } from './orders.service';

@UseGuards(JwtAuthGuard)
@Controller('api/orders') // 👈 prefijo unificado con /api
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post()
  create(@Req() req: any, @Body() body: any) {
    return this.orders.create(req.user.userId, body);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.orders.findAll(req.user.userId);
  }

  @Patch(':id/status')
  updateStatus(@Req() req: any, @Param('id') id: string, @Body('status') status: string) {
    return this.orders.updateStatus(req.user.userId, id, status);
  }
}
