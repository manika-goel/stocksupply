"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import AddSupplierModal from "@/components/AddSupplierModal"; // Modal import kiya

interface Supplier {
  _id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address?: string;
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  // 1. Data Fetch Karne ka function
  const fetchSuppliers = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/suppliers');
      const data = await response.json();
      setSuppliers(data);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  // 2. Naya Supplier Save karne ka function
  const handleSaveSupplier = async (supplierData: any) => {
  try {
    const isEditing = !!editingSupplier;
    const url = isEditing ? `/api/suppliers/${editingSupplier?._id}` : '/api/suppliers';
    const method = isEditing ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(supplierData),
    });

    if (editingSupplier) {
    console.log("Hum is ID ko edit kar rahe hain:", editingSupplier._id); // Ye check karein
    }

    if (response.ok) {
      handleCloseModal(); // Reset state and close
      fetchSuppliers();
    } else {
      const errorData = await response.json();
      alert("Error: " + errorData.message);
    }
  } catch (error) {
    console.error("Save failed:", error);
  }
};
  

  const handleDeleteSupplier = async (id: string) => {
  if (!confirm("Are you sure you want to delete this supplier?")) return;

  try {
    const response = await fetch(`/api/suppliers/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      fetchSuppliers(); // List refresh karein
    } else {
      alert("Failed to delete supplier");
    }
  } catch (error) {
    console.error("Delete failed:", error);
  }
  };

  const handleEditClick = (supplier: Supplier) => {
  setEditingSupplier(supplier); // Supplier ka data state mein dalo
  setIsModalOpen(true);        // Modal kholo
  };

  const handleCloseModal = () => {
  setIsModalOpen(false);
  setEditingSupplier(null); // Reset karna zaroori hai
  };

  return (
    <div className="p-6">
      <PageHeader 
        title="Suppliers" 
        subtitle="Manage your product vendors and their contact details." 
      />

      <div className="mt-6 flex justify-end">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          + Add Supplier
        </button>
      </div>

      {/* Table Section */}
      <div className="mt-6 overflow-x-auto bg-white shadow-sm border border-gray-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-semibold text-gray-700">Business Name</th>
              <th className="p-4 font-semibold text-gray-700">Contact Person</th>
              <th className="p-4 font-semibold text-gray-700">Email</th>
              <th className="p-4 font-semibold text-gray-700">Phone</th>
              <th className="p-4 font-semibold text-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-400 italic">Loading suppliers...</td></tr>
            ) : suppliers.length === 0 ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-400">No suppliers found. Add your first vendor!</td></tr>
            ) : (
              suppliers.map((s) => (
          <tr key={s._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="p-4 font-medium text-gray-900">{s.name}</td>
            <td className="p-4 text-gray-600">{s.contactPerson}</td>
            <td className="p-4 text-gray-600">{s.email}</td>
            <td className="p-4 text-gray-600">{s.phone}</td>
            
            <td className="p-4 text-right">
              <button 
                onClick={() => handleEditClick(s)} // 🔥 Edit handler call kiya
                className="text-blue-500 hover:text-blue-700 font-medium transition-colors mr-4"
              >
                Edit
              </button>
              <button 
                onClick={() => handleDeleteSupplier(s._id)}
                className="text-red-500 hover:text-red-700 font-medium transition-colors"
              >
                Delete
              </button>
            </td>
          </tr>
        ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Supplier Modal Component */}
      <AddSupplierModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveSupplier} 
        supplierToEdit={editingSupplier} 
      />
    </div>
  );
}