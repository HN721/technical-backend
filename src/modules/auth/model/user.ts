import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  lastLogoutAt?: Date;
  lastLoginAt?: Date;


}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },lastLogoutAt: {
        type: Date,
        default: null
      },
      lastLoginAt: {
        type: Date,
        default: null
      },


  },
  { timestamps: true }
);

export default model<IUser>("User", UserSchema);
