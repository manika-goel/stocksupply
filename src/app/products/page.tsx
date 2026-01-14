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
    <div className="p-6">
      <PageHeader
        title="Products"
        subtitle="Manage all your store products here."
      />

      {/* Top Section: Add Product Button */}
      
    <div className="flex justify-between items-center mt-6 mb-4">
        
        {/* Left Side: Search Bar aur Category Filter Dropdown */}
        <div className="flex items-center space-x-4 w-full max-w-2xl">
            
            {/* Search Bar Input Field */}
            <input
                type="text"
                placeholder="Search products by name or category..."
                value={searchTerm} // <-- Step 4.1 ka state
                onChange={handleSearchChange} // <-- Step 4.1 ka function
                className="border p-2 rounded-lg w-full border-gray-300 focus:ring-black focus:border-black"
            />

            {/* Category Filter Dropdown */}
            <select
                value={selectedCategory} // <-- Step 4.2 ka state
                onChange={(e) => setSelectedCategory(e.target.value)} // <-- Step 4.2 ka function
                className="border p-2 rounded-lg border-gray-300 focus:ring-black focus:border-black min-w-[150px]"
            >
                <option value="All">All Categories</option>
                {/* Categories ki list */}
                {['Grocery', 'Dairy', 'Household', 'Electronics', 'Other'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
        </div>

        {/* Right Side: Add Product Button */}
        <button
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex-shrink-0"
            onClick={() => {
                setEditingProduct(null); 
                setOpenModal(true);
            }}
        >
            + Add Product
        </button>
    </div>



      {/* Products Table */}
      <div className="mt-6 overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
                <th 
                    className="p-3 text-left font-semibold text-gray-700" 
                    onClick={() => handleSortChange('name')}
                >
                    Product Name {sortBy === 'name' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                
                {/* Category Header (Clickable नहीं है) */}
                <th className="p-3 text-left font-semibold text-gray-700">Category</th>
                <th className="p-3 text-left font-semibold text-gray-700">Supplier</th>

                <th 
                    className="p-3 text-left font-semibold text-gray-700" 
                    onClick={() => handleSortChange('stock')}
                >
                    Stock {sortBy === 'stock' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th 
                    className="p-3 text-left font-semibold text-gray-700" 
                    onClick={() => handleSortChange('price')}
                >
                    Price {sortBy === 'price' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th className="p-3 text-left font-semibold text-gray-700">Actions</th>
            </tr>
        </thead>

          <tbody>
            {/* <-- Nayi Line! Static rows ki jagah, ab products.map use karein */}
            {sortedProducts.map((product) => (
              <tr key={product._id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-3">{product.name}</td>
                <td className="p-3">{product.category}</td>
                <td className="p-3">
                {typeof (product as any).supplier === 'object' && (product as any).supplier?.name 
                ? (product as any).supplier.name: "No Supplier"}
                </td>
                {/* Stock ka color dynamic rakhein */}
                <td className={`p-3 text-right ${getStockColor(product.stock)}`}>{product.stock}</td>
                <td className="p-3 text-right">₹{product.price.toFixed(2)}</td>
                <td className="p-3 text-center">
                  <button 
                    className="text-blue-600 hover:underline mr-3"
                    onClick={() => handleEditClick(product)} // <-- Nayi Line! Edit button connect
                  >
                    Edit
                  </button>
                  <button className="text-red-600 hover:underline"
                  onClick={() => handleDeleteClick(product)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {/* ------------------------------------------------------------------- */}
          </tbody>
        </table>
      </div>

      {/* AddProductModal component ko naye props dein */}
      <AddProductModal 
        isOpen={openModal} 
        onClose={() => {
          setOpenModal(false);
          setEditingProduct(null); // Modal close hone par reset karein
        }} 
        onSave={handleSaveProduct} // Add product ke liye
        productToEdit={editingProduct} // Edit product ke liye
      />
      <DeleteConfirmModal
        isOpen={isDeleteConfirmOpen}
        onClose={() => {
          setIsDeleteConfirmOpen(false);
          setProductToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        productName={productToDelete ? productToDelete.name : ''}
      />
      {isLoading ? (
    <div className="text-center p-8 text-gray-500">Loading products...</div>
) : (
    // Existing Table rendering logic yahan aayega
    <div className="mt-6 overflow-x-auto bg-white shadow-md rounded-lg">
        {/* Table */}
        {/* ... */}
    </div>
)}
    </div>
  );
}