import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
@Schema({ timestamps: true })
export class Location {
  @Prop({ type: Types.ObjectId, ref: 'User', index: true, required: true }) user: Types.ObjectId;
  @Prop({ required: true }) address: string;
  @Prop({ required: true }) place_id: string;
  @Prop({ required: true }) latitude: number;
  @Prop({ required: true }) longitude: number;
}
export const LocationSchema = SchemaFactory.createForClass(Location);
LocationSchema.index({ user: 1, place_id: 1 }, { unique: true });
