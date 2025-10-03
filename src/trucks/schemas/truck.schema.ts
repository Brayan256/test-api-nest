import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
@Schema({ timestamps: true })
export class Truck {
  @Prop({ type: Types.ObjectId, ref: 'User', index: true, required: true }) user: Types.ObjectId;
  @Prop({ required: true }) year: string;
  @Prop({ required: true }) color: string;
  @Prop({ required: true }) plates: string;
}
export const TruckSchema = SchemaFactory.createForClass(Truck);
TruckSchema.index({ user: 1, plates: 1 }, { unique: true });
