import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: 'User', index: true, required: true }) user: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Truck', required: true }) truck: Types.ObjectId;
  @Prop({ enum: ['created','in transit','completed'], default: 'created' }) status: string;
  @Prop({ type: Types.ObjectId, ref: 'Location', required: true }) pickup: Types.ObjectId;
  @Prop({ type: Types.ObjectId, ref: 'Location', required: true }) dropoff: Types.ObjectId;
}
export const OrderSchema = SchemaFactory.createForClass(Order);
OrderSchema.index({ user: 1, status: 1 });
