import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
import Supplier from '@/models/Supplier';
//import mongoose from 'mongoose';
export async function GET() {
    await dbConnect();
    try {
        //const totalProducts = await Product.countDocuments();
        const totalSuppliers = await Supplier.countDocuments();
        const products = await Product.find({});

        // 1. Total Value (Price * Stock)
        const totalValue = products.reduce((sum, item) => sum + (item.price * item.stock), 0);

        // 2. Low Stock Count
        const lowStockCount = products.filter(item => item.stock < 10).length;

        // 3. Category wise breakdown (Ye aapke dynamic category ke liye hai)
        const categoryData = products.reduce((acc: any, item) => {
            acc[item.category] = (acc[item.category] || 0) + 1;
            return acc;
        }, {});

        return NextResponse.json({
            totalSuppliers,
            totalItems: products.length,
            totalValue,
            lowStockCount,
            categories: Object.keys(categoryData), // Saari unique categories ki list
            categoryCount: Object.keys(categoryData).length
        }, { status: 200 });
        
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}