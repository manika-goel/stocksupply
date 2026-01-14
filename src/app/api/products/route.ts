// app/api/products/route.ts

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect'; // Step 6.3 se
import Product from '@/models/Product'; // Task 7 se
import Supplier from '@/models/Supplier';
import mongoose from 'mongoose';

// *** 1. GET Request: Saare Products Fetch Karna ***
export async function GET() {
  try {
    await dbConnect();

    // 1. Pehle ensure karein ki Supplier model register ho chuka hai
    // Bina iske populate() kabhi-kabhi 500 error deta hai
    //const allSuppliers = await Supplier.find({}).limit(1); 
    //console.log("Suppliers check successful");
    if (!mongoose.models.Supplier) {
        mongoose.model('Supplier', Supplier.schema);
    }

    // 2. Ab products fetch karein
    const products = await Product.find({})
      .populate({
        path: 'supplier',
        model: 'Supplier' // Model ka naam string mein dena zaroori hai
      })
      .sort({ createdAt: -1 });

    return NextResponse.json(products, { status: 200 });
  } catch (error: any) {
    console.error("❌ Database Error:", error.message);
    return NextResponse.json(
      { message: "Fetch failed", error: error.message }, 
      { status: 500 }
    );
  }
}

// *** 2. POST Request: Naya Product Create Karna ***
export async function POST(request: Request) {
  
  try {
    await dbConnect(); // Database se connect karein
    const body = await request.json(); // Frontend se aaya hua JSON data

    delete body._id;
    console.log("Clean Data for MongoDB:", body);
    // Naya product banayein aur usse database mein save karein
    const newProduct = await Product.create(body);

    // Frontend ko naya product return karein
    return NextResponse.json(newProduct, { status: 201 }); 
  } catch (error: any) {
    console.error("--- BACKEND POST ERROR ---", error);
    // Agar Mongoose validation fail hoti hai (jaise required field missing), toh 400 error denge
    
    return NextResponse.json({ message: "Failed to create product" }, { status: 500 });
  }
}

