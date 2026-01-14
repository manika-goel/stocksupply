"use client";

import { useState, useEffect } from "react";
import { X, Save } from 'lucide-react';

interface AddSupplierModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (supplierData: any) => void;
    supplierToEdit?: any; // Interface mein sahi hai
}

// 🔥 UPDATE: Yahan brackets ke andar 'supplierToEdit' add kiya
export default function AddSupplierModal({ isOpen, onClose, onSave, supplierToEdit }: AddSupplierModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        contactPerson: "",
        email: "",
        phone: "",
        address: ""
    });

    useEffect(() => {
        if (supplierToEdit) {
            // Edit mode: Purana data bharo
            setFormData({
                name: supplierToEdit.name || "",
                contactPerson: supplierToEdit.contactPerson || "",
                email: supplierToEdit.email || "",
                phone: supplierToEdit.phone || "",
                address: supplierToEdit.address || "" // Address bhi add kiya
            });
        } else {
            // Add mode: Form khali rakho
            setFormData({ name: "", contactPerson: "", email: "", phone: "", address: "" });
        }
    }, [supplierToEdit, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        // Form reset handleSave ke baad SuppliersPage mein handleCloseModal se ho jayega
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-[90%] max-w-md shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">
                        {supplierToEdit ? "Edit Supplier" : "Add New Supplier"}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-900">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Supplier Business Name"
                        className="border p-2 rounded w-full"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Contact Person Name"
                        className="border p-2 rounded w-full"
                        value={formData.contactPerson}
                        onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="border p-2 rounded w-full"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Phone Number"
                        className="border p-2 rounded w-full"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                    />
                    <textarea
                        placeholder="Office Address"
                        className="border p-2 rounded w-full"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />

                    <div className="flex justify-end gap-3 mt-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                        <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg">
                            <Save size={18} /> {supplierToEdit ? "Update Supplier" : "Save Supplier"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}