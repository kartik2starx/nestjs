import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { mongo } from 'mongoose';
import { UserSettings } from './userSettings.schema';

@Schema()
export class User {
  @Prop({ unique: true, required: true })
  username: string;
  @Prop({ required: false })
  avatarUrl?: string;
  @Prop({ required: false })
  displayName?: string;

  @Prop({ required: true })
  password: string;
  @Prop({ unique: true, required: true })
  email:string
  @Prop({ type:mongoose.Schema.Types.ObjectId, ref: 'UserSettings' })
  settings?: UserSettings;
  @Prop({unique:true,required:true})
  refresh_token?:string
}

export const UserSchema=SchemaFactory.createForClass(User)
