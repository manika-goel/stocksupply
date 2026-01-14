"use client";

import { useState, useEffect } from "react";
import { X, Save } from 'lucide-react'; 
import { Product, NewProductData } from '@/types/inventory'; 

const INITIAL_FORM_STATE: any = { // NewProductData ko any kiya taaki supplier store ho sake
  name: '',
  category: '',
  stock: '',
  price: '',
  supplier: '', // 🔥 ADDED: Supplier field state mein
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
  const [errors, setErrors] = useState<Partial<any>>({});
  const [suppliers, setSuppliers] = useState<any[]>([]); // 🔥 ADDED: Suppliers list state

  // 🔥 ADDED: Suppliers fetch karne ka logic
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
        supplier: (productToEdit as any).supplier?._id || (productToEdit as any).supplier || '', // 🔥 Edit mode mein supplier ID
      });
    } else {
      setFormData(INITIAL_FORM_STATE);
    }
    setErrors({});
  }, [productToEdit, isOpen]); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validation logic (aapka purana wala) yahan rakhein
    
    const productToSave = {
      ...formData,
      _id: productToEdit ? productToEdit._id : undefined,
      stock: parseInt(formData.stock || '0'), 
      price: parseFloat(formData.price || '0'),
      // Agar supplier select nahi kiya toh use null ya undefined bhejein
      supplier: formData.supplier || undefined, 
    };
    onSave(productToSave);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 text-black">
      <div className="bg-white p-6 rounded-lg w-[90%] max-w-md shadow-lg">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">{productToEdit ? "Edit Product" : "Add New Product"}</h2>
            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-900">
                <X size={24} />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          {/* Product Name */}
          <label className="block text-sm font-medium text-gray-700">
            Product Name
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="border p-2 rounded w-full mt-1 border-gray-300" required />
          </label>

          {/* Category */}
          <label className="block text-sm font-medium text-gray-700">
            Category
            <input type="text" name="category" list="category-list" value={formData.category} onChange={handleChange} className="border p-2 rounded w-full mt-1 border-gray-300" required />
            <datalist id="category-list">
              {existingCategories.map(cat => <option key={cat} value={cat} />)}
            </datalist>
          </label>

          {/* 🔥 ADDED: Supplier Dropdown - Ise Category ke niche add kiya hai */}
          <label className="block text-sm font-medium text-gray-700">
            Supplier (Optional)
            <select 
              name="supplier" 
              value={formData.supplier} 
              onChange={handleChange} 
              className="border p-2 rounded w-full mt-1 border-gray-300 bg-white"
            >
              <option value="">Select a Supplier</option>
              {suppliers.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          {/* Stock & Price */}
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-medium text-gray-700">
              Stock
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} className="border p-2 rounded w-full mt-1 border-gray-300" />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              Price (₹)
              <input type="number" name="price" value={formData.price} onChange={handleChange} step="0.01" className="border p-2 rounded w-full mt-1 border-gray-300" />
            </label>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
            <button type="submit" className="flex items-center space-x-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors">
              <Save size={18} />
              <span>{productToEdit ? "Update" : "Create"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}