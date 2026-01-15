"use client";

import { X, AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  productName: string;
}

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, productName }: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    // 🔥 Naya: Backdrop blur ke saath modern overlay
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-in fade-in duration-200">
      
      {/* 🔥 Modern Card Design */}
      <div className="bg-white rounded-[2rem] w-full max-w-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 relative">
        
        {/* Close Icon (Top Right) */}
        <button 
          onClick={onClose} 
          className="absolute right-5 top-5 p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-all"
        >
          <X size={18} />
        </button>

        <div className="p-8 text-center">
          {/* 🔥 Warning Icon with soft glow */}
          <div className="mx-auto w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mb-6 border border-red-100 shadow-sm shadow-red-100/50">
            <AlertTriangle size={36} className="text-red-500" />
          </div>

          {/* Text Section */}
          <h2 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Are you sure?</h2>
          <p className="text-sm text-slate-500 leading-relaxed px-2">
            You are about to permanently remove <br />
            <span className="font-bold text-slate-800 underline decoration-red-200 underline-offset-4 italic">
               "{productName}" 
            </span>. <br />
            This action cannot be undone.
          </p>

          {/* 🔥 Styled Action Buttons */}
          <div className="flex flex-col gap-3 mt-8">
            <button
              type="button"
              className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 shadow-lg shadow-red-100 transition-all active:scale-95 flex items-center justify-center gap-2"
              onClick={onConfirm}
            >
              Confirm Delete
            </button>
            <button
              type="button"
              className="w-full py-4 bg-white text-slate-500 rounded-2xl font-bold hover:bg-slate-50 border border-slate-100 transition-all active:scale-95"
              onClick={onClose}
            >
              No, Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}