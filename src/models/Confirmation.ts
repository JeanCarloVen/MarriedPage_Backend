import mongoose, { Schema, Document } from "mongoose";

export type ConfirmationType = Document & {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  confirmation: boolean;
  comment: string;
};

const ConfirmationSchema: Schema = new Schema({
  email: {
    type: String,
    required: true,
    trim: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  confirmation: {
    type: Boolean,
    required: true,
  },
  plusOne: {
    type: Boolean,
    required: true,
  },
  comment: {
    type: String,
  },
});

const Confirmation = mongoose.model<ConfirmationType>(
  "Confirmation",
  ConfirmationSchema
);

export default Confirmation;
