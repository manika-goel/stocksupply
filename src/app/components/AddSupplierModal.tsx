"use client";

import { useState, useEffect } from "react";
import { X, Save, Building2, User, Mail, Phone, MapPin } from 'lucide-react';

interface AddSupplierModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (supplierData: any) => void;
    supplierToEdit?: any;
}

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
        setFormData({
            name: supplierToEdit.name || "",
            contactPerson: supplierToEdit.contactPerson || "",
            email: supplierToEdit.email || "",
            phone: supplierToEdit.phone || "",
            address: supplierToEdit.address || ""
        });
        } else {
        setFormData({ name: "", contactPerson: "", email: "", phone: "", address: "" });
        }
    }, [supplierToEdit, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
        <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <div>
                <h2 className="text-xl font-bold text-slate-900">
                {supplierToEdit ? "Edit Vendor Details" : "Register New Vendor"}
                </h2>
                <p className="text-xs text-slate-500 mt-1">Fill in the contact information for your supplier.</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-200 text-slate-400">
                <X size={20} />
            </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
            
            {/* Business Name */}
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <Building2 size={14} /> Business Name
                </label>
                <input
                required
                type="text"
                placeholder="e.g. Global Tech Solutions"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-slate-900"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
            </div>

            {/* Contact Person */}
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <User size={14} /> Contact Person
                </label>
                <input
                required
                type="text"
                placeholder="e.g. Rahul Sharma"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                />
            </div>

            {/* Email & Phone Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                    <Mail size={14} /> Email
                </label>
                <input
                    required
                    type="email"
                    placeholder="vendor@email.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                </div>
                <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                    <Phone size={14} /> Phone
                </label>
                <input
                    required
                    type="text"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <MapPin size={14} /> Office Address
                </label>
                <textarea
                placeholder="Full office or warehouse address..."
                rows={2}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none resize-none"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
                <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3.5 border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all active:scale-95"
                >
                Cancel
                </button>
                <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all active:scale-95"
                >
                <Save size={18} />
                {supplierToEdit ? "Update Vendor" : "Register Vendor"}
                </button>
            </div>
            </form>
        </div>
        </div>
    );
    }