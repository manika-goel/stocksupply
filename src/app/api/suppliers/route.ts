import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Supplier from '@/models/Supplier';

export async function GET() {
    await dbConnect();
    try {
        const suppliers = await Supplier.find({}).sort({ createdAt: -1 });
        return NextResponse.json(suppliers, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Fetch failed" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    await dbConnect();
    try {
        const body = await request.json();
        const newSupplier = await Supplier.create(body);
        return NextResponse.json(newSupplier, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 400 });
    }
}