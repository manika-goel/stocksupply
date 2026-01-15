"use client";

import { useState, useEffect } from "react";
import { X, Save, Package, Tag, Users, Hash, DollarSign } from 'lucide-react'; 
import { Product } from '@/types/inventory'; 

const INITIAL_FORM_STATE = {
  name: '',
  category: '',
  stock: '',
  price: '',
  supplier: '',
};

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: any) => void; 
  productToEdit: Product | null;
  existingCategories?: string[];
}

export default function AddProductModal({ 
  isOpen, 
  onClose, 
  onSave, 
  productToEdit,
  existingCategories = ['Grocery', 'Dairy', 'Household', 'Electronics']
}: AddProductModalProps) {
  
  const [formData, setFormData] = useState<any>(INITIAL_FORM_STATE);
  const [suppliers, setSuppliers] = useState<any[]>([]);

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const res = await fetch('/api/suppliers');
        const data = await res.json();
        setSuppliers(data);
      } catch (error) {
        console.error("Failed to fetch suppliers", error);
      }
    };
    if (isOpen) fetchSuppliers();
  }, [isOpen]);

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        name: productToEdit.name,
        category: productToEdit.category,
        stock: productToEdit.stock.toString(), 
        price: productToEdit.price.toString(),
        supplier: (productToEdit as any).supplier?._id || (productToEdit as any).supplier || '',
      });
    } else {
      setFormData(INITIAL_FORM_STATE);
    }
  }, [productToEdit, isOpen]); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productToSave = {
      ...formData,
      _id: productToEdit ? productToEdit._id : undefined,
      stock: parseInt(formData.stock || '0'), 
      price: parseFloat(formData.price || '0'),
      supplier: formData.supplier || undefined, 
    };
    onSave(productToSave);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{productToEdit ? "Edit Product" : "New Product"}</h2>
            <p className="text-xs text-slate-500 mt-1">Manage your inventory items details below.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-200 text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          
          {/* Product Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
              <Package size={14} /> Product Name
            </label>
            <input 
              type="text" 
              name="name" 
              placeholder="e.g. Fresh Milk 1L"
              value={formData.name} 
              onChange={handleChange} 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-slate-900" 
              required 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <Tag size={14} /> Category
              </label>
              <input 
                type="text" 
                name="category" 
                list="category-list" 
                placeholder="Select or type..."
                value={formData.category} 
                onChange={handleChange} 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none" 
                required 
              />
              <datalist id="category-list">
                {existingCategories.map(cat => <option key={cat} value={cat} />)}
              </datalist>
            </div>

            {/* Supplier */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <Users size={14} /> Supplier
              </label>
              <select 
                name="supplier" 
                value={formData.supplier} 
                onChange={handleChange} 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none"
              >
                <option value="">Select a Supplier</option>
                {suppliers.map((s) => (
                  <option key={s._id} value={s._id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {/* Stock */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <Hash size={14} /> Stock
              </label>
              <input 
                type="number" 
                name="stock" 
                placeholder="0"
                value={formData.stock} 
                onChange={handleChange} 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none" 
              />
            </div>

            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1 flex items-center gap-2">
                <DollarSign size={14} /> Price (₹)
              </label>
              <input 
                type="number" 
                name="price" 
                placeholder="0.00"
                value={formData.price} 
                onChange={handleChange} 
                step="0.01" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none" 
              />
            </div>
          </div>

          {/* Actions */}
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
              {productToEdit ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}