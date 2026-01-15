"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import AddSupplierModal from "@/components/AddSupplierModal";
import DeleteConfirmModal from "@/components/DeleteConfirmModal"; // 🔥 Naya Import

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

  // ✅ STEP 1: States (Jo aapne pehle hi kar li hain)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [supplierToDelete, setSupplierToDelete] = useState<Supplier | null>(null);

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

  // ✅ STEP 2: Naye Functions (Purana handleDeleteSupplier replace karein)
  
  // Modal kholne ke liye
  const openDeleteModal = (supplier: Supplier) => {
    setSupplierToDelete(supplier);
    setIsDeleteModalOpen(true);
  };

  // Modal mein "Confirm" dabane par ye chalega
  const handleConfirmDelete = async () => {
    if (!supplierToDelete) return;

    try {
      const response = await fetch(`/api/suppliers/${supplierToDelete._id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchSuppliers(); // List refresh
        setIsDeleteModalOpen(false); // Modal band
        setSupplierToDelete(null); // State clear
      } else {
        alert("Failed to delete supplier");
      }
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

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

      if (response.ok) {
        handleCloseModal();
        fetchSuppliers();
      } else {
        const errorData = await response.json();
        alert("Error: " + errorData.message);
      }
    } catch (error) {
      console.error("Save failed:", error);
    }
  };

  const handleEditClick = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSupplier(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <PageHeader 
          title="Vendor Directory" 
          subtitle="Manage your product vendors and their contact details." 
        />
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
        >
          <span className="text-xl">+</span> Add Supplier
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-wider font-bold">
                <th className="p-4 border-b border-gray-50">Business Name</th>
                <th className="p-4 border-b border-gray-50">Contact Person</th>
                <th className="p-4 border-b border-gray-50">Contact Details</th>
                <th className="p-4 border-b border-gray-50 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-400">Fetching vendors...</td>
                </tr>
              ) : suppliers.map((s) => (
                <tr key={s._id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold">
                        {s.name.charAt(0)}
                      </div>
                      <p className="font-bold text-gray-900">{s.name}</p>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-700">{s.contactPerson}</td>
                  <td className="p-4 text-xs text-gray-500">
                    <div>📧 {s.email}</div>
                    <div>📞 {s.phone}</div>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEditClick(s)} className="p-2 text-gray-400 hover:text-blue-600 transition-all">✏️</button>
                      
                      {/* ✅ STEP 3: Table Button Update */}
                      <button 
                        onClick={() => openDeleteModal(s)} 
                        className="p-2 text-gray-400 hover:text-red-600 transition-all"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AddSupplierModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveSupplier} 
        supplierToEdit={editingSupplier} 
      />

      {/* ✅ STEP 4: Delete Modal Integration */}
      <DeleteConfirmModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        productName={supplierToDelete?.name || ""} 
      />
    </div>
  );
}