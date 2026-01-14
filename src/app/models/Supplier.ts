import mongoose, { Schema, Document } from 'mongoose';

export interface ISupplier extends Document {
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
    address?: string;
}

const SupplierSchema: Schema = new Schema({
    name: { type: String, required: [true, 'Supplier name is required.'], trim: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    address: { type: String },
    }, { timestamps: true });

const Supplier = (mongoose.models.Supplier || 
    mongoose.model<ISupplier>('Supplier', SupplierSchema)) as mongoose.Model<ISupplier>;

export default Supplier;