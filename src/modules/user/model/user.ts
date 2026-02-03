import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  tanggal: Date;
  description?: string;
}

const ProfileSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    tanggal: {
      type: Date,
      required: true
    },
    description: {
      type: String,
      default: null
    }
  },
  {
    timestamps: true 
  }
);

export default model<IUser>("Profile", ProfileSchema);
