import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

class Victim {
  @Prop({ required: true }) name: string;
  @Prop() age: number;
  @Prop() family: string;
  @Prop() murderMethod: string;
}

@Schema()
export class Case extends Document {
  @Prop({ required: true, unique: true })
  caseNumber: string;

  @Prop() 
  description: string;

  @Prop() 
  detective: string;

  @Prop([String])
  relatedCases: string[];

  @Prop([Victim])
  victims: Victim[];
}

export const CaseSchema = SchemaFactory.createForClass(Case);
