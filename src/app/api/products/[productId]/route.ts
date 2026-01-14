// app/api/products/[productId]/route.ts

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';
//import { Product as ProductType } from '@/types/inventory'; // Frontend type

// Type definition for route parameters
//interface Context {
//    params: {
//        productId: string;
//    };
//}

// *** 1. PUT Request: Product Update Karna ***
export async function PUT(
    request: Request, 
    { params }: { params: Promise<{ productId: string }> } // Type badal diya
) {
    await dbConnect();
    try {
    // 🔥 Next.js 15 Fix: params ko await karein
    const { productId } = await params; 
    
    const body = await request.json();
    const updatedProduct = await Product.findByIdAndUpdate(
      productId, // Ab ye sahi ID hai
        body,
        { new: true, runValidators: true }
    );

    if (!updatedProduct) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(updatedProduct, { status: 200 });
    } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
  { params }: { params: Promise<{ productId: string }> } // Type badal diya
) {
    await dbConnect();
    try {
    // 🔥 Next.js 15 Fix: params ko await karein
    const { productId } = await params;

    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Deleted successfully" }, { status: 200 });
    } catch (error) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
}