import { Controller, Post, Get, Patch, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LocationsService } from './locations.service';

@UseGuards(JwtAuthGuard)
@Controller('api/locations')
export class LocationsController {
  constructor(private readonly locations: LocationsService) {}

  @Post()
  create(@Req() req: any, @Body('place_id') place_id: string) {
    return this.locations.createFromPlace(req.user.userId, place_id);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.locations.findAll(req.user.userId);
  }

  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() body: any) {
    return this.locations.update(req.user.userId, id, body);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this.locations.remove(req.user.userId, id);
  }
}
