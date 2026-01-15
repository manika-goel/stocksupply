"use client";

import { useState, useEffect} from "react";
import PageHeader from "@/components/PageHeader";
import AddProductModal from "@/components/AddProductModal";
// <-- Nayi Line! TypeScript Type ko import karein
import { Product } from "@/types/inventory"; 
import DeleteConfirmModal from "@/components/DeleteConfirmModal";

//-----------------------------------------------------------------------


export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]); // <--- Khali array
  const [isLoading, setIsLoading] = useState(true); 
  const [openModal, setOpenModal] = useState(false);
  
  // <-- Nayi Line! Products ka state banayein
  //const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS); 
  // <-- Nayi Line! Edit product ke liye state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null); 
  // --------------------------------------------------------------------------
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false); // Confirmation modal ke liye
  const [productToDelete, setProductToDelete] = useState<Product | null>(null); // Jis product ko delete karna hai
  // <-- Nayi Line! Add Product ka Function
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name'); // sort key: 'name', 'stock', or 'price'
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSaveProduct = async (productData: Product) => {
    try {
        const isEditing = !!editingProduct;
        const url = isEditing ? `/api/products/${editingProduct._id}` : '/api/products';
        const method = isEditing ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData),
        });

        if (!response.ok) {
            throw new Error(`Failed to ${isEditing ? 'update' : 'add'} product`);
        }

        // 🔥 SOLUTION: Sirf state update karne ke bajaye, 
        // fresh data fetch karein taaki Supplier Name turant dikhe.
        await fetchProducts(); 
        
        // Modal aur State reset karein
        setOpenModal(false);
        setEditingProduct(null);

    } catch (error) {
        console.error("Error saving product:", error);
        alert("Kuch galat hua! Product save nahi ho paya.");
    }
};
  const handleConfirmDelete = async () => {
    if (productToDelete && productToDelete._id) {
        try {
            // Backend ko delete request bhejein
            const response = await fetch(`/api/products/${productToDelete._id}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to delete product');
            }

            // Agar DB se delete ho gaya, tabhi UI se hatayein
            setProducts(prev => prev.filter(p => p._id !== productToDelete._id));
            
            setIsDeleteConfirmOpen(false);
            setProductToDelete(null);

        } catch (error) {
            console.error("Delete Error:", error);
            alert("Could not delete product. Check if server is running.");
        }
    }
};

  // <-- Nayi Line! Edit Product ka Function (Task 2 ki shuruaat)
  const handleEditClick = (product: Product) => {
    setEditingProduct(product); 
    setOpenModal(true);      
  };

  // <-- Nayi Line! Low Stock Colour Highlighting
  const getStockColor = (stock: number) => {
    if (stock < 10) {
      return 'text-red-600 font-semibold'; // Low stock
    }
    return 'text-gray-700';
  };
  // --------------------------------------------------------------------------
  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);       // Product data store karein
    setIsDeleteConfirmOpen(true);      // Confirmation modal kholen
  };
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };
  // app/products/page.tsx (return statement se pehle)


  // app/products/page.tsx (return statement se pehle)

const filteredProducts = products
    // 1. Search Filter (Search Term ko 'name' aur 'category' mein dhoondhe)
    .filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    ) // <--- Fix 1: Yahan pehla filter method band hota hai
    
    // 2. Category Filter (Doosra .filter() ab pehle wale ke result par chalaega)
    .filter(product => 
        selectedCategory === 'All' || product.category === selectedCategory
    ); 
// -------------------------------------------------------------
  const handleSortChange = (key: 'name' | 'stock' | 'price') => {
    if (sortBy === key) {
        // Agar same column par click kiya, toh order toggle karo
        setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
        // Naye column par click kiya, toh use set karo aur order 'asc' rakho
        setSortBy(key);
        setSortOrder('asc');
    }
};
  // app/products/page.tsx (return statement se pehle)

const sortedProducts = [...filteredProducts].sort((a, b) => {
    // Fix 2: Type Assertion se TypeScript ko batayein ki sortBy Product ki ek valid key hai
    const sortKey = sortBy as keyof Product; 
    
    // aValue aur bValue ko sortKey ke through access karein
    const aValue = a[sortKey];
    const bValue = b[sortKey];
    
    let comparison = 0;
    
    // String comparison (name)
    if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.localeCompare(bValue);
    } 
    // Number comparison (stock, price)
    else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
    }

    // Sort Order apply karein
    return sortOrder === 'asc' ? comparison : comparison * -1;
});
// -------------------------------------------------------------
  return (
  <div className="space-y-6">
    {/* Header Section */}
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <PageHeader
        title="Inventory Products"
        subtitle="Manage stock levels, pricing, and suppliers."
      />
      <button
        className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
        onClick={() => {
          setEditingProduct(null);
          setOpenModal(true);
        }}
      >
        <span className="text-xl">+</span> Add Product
      </button>
    </div>

    {/* 🔥 Modern Search & Filter Bar */}
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col lg:flex-row gap-4">
      <div className="relative flex-1">
        <span className="absolute left-4 top-3 text-gray-400">🔍</span>
        <input
          type="text"
          placeholder="Search products by name or category..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm"
        />
      </div>
      
      <div className="flex gap-3">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-gray-50 border border-gray-100 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 outline-none focus:ring-2 focus:ring-blue-500/10"
        >
          <option value="All">All Categories</option>
          {['Grocery', 'Dairy', 'Household', 'Electronics', 'Other'].map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        
        <div className="flex border border-gray-100 rounded-xl overflow-hidden bg-gray-50 text-xs font-bold uppercase">
          <button 
            onClick={() => handleSortChange('name')}
            className={`px-3 py-2 ${sortBy === 'name' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
          >
            Name {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
          <button 
            onClick={() => handleSortChange('stock')}
            className={`px-3 py-2 border-l border-gray-100 ${sortBy === 'stock' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
          >
            Stock {sortBy === 'stock' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
        </div>
      </div>
    </div>

    {/* 🔥 Clean Table UI */}
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-wider font-bold">
              <th className="p-4 border-b border-gray-50">Product Details</th>
              <th className="p-4 border-b border-gray-50">Category</th>
              <th className="p-4 border-b border-gray-50">Supplier</th>
              <th className="p-4 border-b border-gray-50 text-center">Stock</th>
              <th className="p-4 border-b border-gray-50">Price</th>
              <th className="p-4 border-b border-gray-50 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sortedProducts.map((product) => (
              <tr key={product._id} className="hover:bg-blue-50/20 transition-all group">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-lg">📦</div>
                    <div>
                      <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{product.name}</p>
                      <p className="text-[10px] text-gray-400 font-mono uppercase">ID: {product._id?.slice(-6)}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-tight">
                    {product.category}
                  </span>
                </td>
                <td className="p-4">
                  <p className="text-sm text-gray-600">
                    {(product as any).supplier?.name || "No Supplier"}
                  </p>
                </td>
                <td className="p-4 text-center">
                  <span className={`px-2.5 py-1 rounded-lg text-sm font-bold ${
                    product.stock < 10 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {product.stock}
                  </span>
                </td>
                <td className="p-4 font-bold text-gray-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => handleEditClick(product)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      title="Edit Product"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => handleDeleteClick(product)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      title="Delete Product"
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
      
      {/* Empty State */}
      {sortedProducts.length === 0 && !isLoading && (
        <div className="p-20 text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-gray-500 font-medium">No products found matching your criteria.</p>
        </div>
      )}
    </div>

    {/* Modals remains same */}
    <AddProductModal 
      isOpen={openModal} 
      onClose={() => { setOpenModal(false); setEditingProduct(null); }} 
      onSave={handleSaveProduct} 
      productToEdit={editingProduct} 
    />
    <DeleteConfirmModal
      isOpen={isDeleteConfirmOpen}
      onClose={() => { setIsDeleteConfirmOpen(false); setProductToDelete(null); }}
      onConfirm={handleConfirmDelete}
      productName={productToDelete ? productToDelete.name : ''}
    />
  </div>
);
}