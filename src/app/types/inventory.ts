// app/types/inventory.ts

export interface Product {
    _id?: string; // MongoDB se aayega
    name: string;
    category: string;
    stock: number;
    price: number;
    createdAt?: string;
    updatedAt?: string;
    supplier?: any;
}

// Form data ke liye type (Inputs hamesha string hote hain)
export type NewProductData = {
  name: string;
  category: string;
  stock: string; 
  price: string; 
};