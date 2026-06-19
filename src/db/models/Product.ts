import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  img: string;
  text: string;
  category?: string;
}

const ProductSchema: Schema = new Schema({
  title: { type: String, required: true },
  img: { type: String, required: true },
  text: { type: String, required: true },
  category: { type: String, required: false },
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
