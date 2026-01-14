import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Supplier from '@/models/Supplier';

// 1. UPDATE (PUT) Function
export async function PUT(request: Request, { params }: { params: Promise<{ supplierId: string }> }) {
    try {
        await dbConnect();
        
        // 🔥 Folder ka naam [supplierId] hai, isliye yahan wahi naam aayega
        const { supplierId } = await params; 
        const body = await request.json();
        
        // Ab terminal mein check karein, yahan asli ID aayegi!
        console.log("Updating Supplier with ID:", supplierId);

        const updatedSupplier = await Supplier.findByIdAndUpdate(
            supplierId, 
            body, 
            { new: true }
        );
    
        if (!updatedSupplier) {
            return NextResponse.json({ message: "Supplier database mein nahi mila" }, { status: 404 });
        }
        
        return NextResponse.json(updatedSupplier);
    } catch (error: any) {
        console.error("Update Error:", error);
        return NextResponse.json({ message: error.message }, { status: 400 });
    }
}

// 2. DELETE Function
export async function DELETE(request: Request, { params }: { params: Promise<{ supplierId: string }> }) {
    try {
        await dbConnect();
        
        // 🔥 Yahan bhi 'supplierId' hi use karein
        const { supplierId } = await params;
        
        console.log("Deleting Supplier with ID:", supplierId);

        const deletedSupplier = await Supplier.findByIdAndDelete(supplierId);

        if (!deletedSupplier) {
            return NextResponse.json({ message: "Supplier not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Supplier deleted successfully" }, { status: 200 });
    } catch (error: any) {
        console.error("Delete Error:", error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}