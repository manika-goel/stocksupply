// app/models/Product.ts

import mongoose, { Schema, Document } from 'mongoose';

// 1. TypeScript Interface: Yeh define karta hai ki Product object kaisa dikhega
export interface IProduct extends Document {
  name: string;
  category: string;
  stock: number;
  price: number;
  supplier?: mongoose.Types.ObjectId | any;
  // Mongoose automatically _id aur timestamps: true se createdAt, updatedAt add kar dega
}

// 2. Mongoose Schema: Yeh database structure define karta hai
const ProductSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'Product name is required.'],
    trim: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required.'],
  },
  stock: {
    type: Number,
    required: [true, 'Stock quantity is required.'],
    default: 0,
    min: [0, 'Stock cannot be negative.'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required.'],
    min: [0.01, 'Price must be greater than zero.'],
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier', // Yeh 'Supplier' wahi naam hona chahiye jo aapne Supplier model mein rakha hai
    required: false,
  },
}, { 
  timestamps: true // Yeh createdAt aur updatedAt fields automatically add karta hai
});

// 3. Model Creation:
// Next.js mein baar-baar model compile hone se bachne ke liye, hum check karte hain
// ki model pehle se bana hua hai ya nahi.
const Product = (mongoose.models.Product ||
  mongoose.model<IProduct>('Product', ProductSchema)) as mongoose.Model<IProduct>;

export default Product;