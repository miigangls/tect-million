import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PropertyDocument = Property & Document;

@Schema({ timestamps: true })
export class Property {
  @Prop({ required: true, index: true })
  idOwner: string;

  @Prop({ required: true, index: true })
  name: string;

  @Prop({ required: true, index: true })
  address: string;

  @Prop({ required: true, index: true, min: 0 })
  price: number;

  @Prop({ required: true })
  imageUrl: string;
}

export const PropertySchema = SchemaFactory.createForClass(Property);

// Índices compuestos para mejorar búsquedas
PropertySchema.index({ name: 'text', address: 'text' });
PropertySchema.index({ price: 1, createdAt: -1 });

