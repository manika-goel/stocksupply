"use client";

import { Product } from '@/types/inventory'; // Product type import karein
import { X, AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void; // Final delete action ke liye
  productName: string; // Message mein dikhane ke liye
}

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, productName }: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    // Modal Overlay
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg w-[90%] max-w-sm shadow-xl border-t-4 border-red-500">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle size={24} className="text-red-500 flex-shrink-0" />
          <h2 className="text-xl font-semibold text-red-700">Confirm Deletion</h2>
        </div>

        {/* Message */}
        <p className="text-gray-700 mb-6">
          Are you sure you want to delete the product: 
          <span className="font-bold"> "{productName}"</span>?
          This action cannot be undone.
        </p>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-1"
            onClick={onConfirm}
          >
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}