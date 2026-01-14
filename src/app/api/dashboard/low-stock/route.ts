import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
import Supplier from '@/models/Supplier';

export async function GET() {
    try {
        await dbConnect();
        const s = Supplier;
        // 10 se kam quantity waale products dhoondho aur supplier ka naam bhi le aao
       // $lt (Less Than) ki jagah $lte (Less Than or Equal to) use karein
        const lowStockProducts = await Product.find({ stock: { $lte: 10 } })
        .populate('supplier', 'name')
        .lean();

        console.log("Low Stock Found:", lowStockProducts.length);
        return NextResponse.json(lowStockProducts);
    } catch (error: any) {
        console.error("Low Stock API Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
    }