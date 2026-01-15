import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
//@ts-ignore
import "./globals.css";
// ✅ Kyunki components folder layout ke bilkul bagal mein hai
import Sidebar from "./components/Sidebar"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inventory Pro",
  description: "Modern Inventory Management",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <div className="flex"> 
          {/* 1. Sidebar apni jagah fixed rahega */}
          <Sidebar />

          {/* 2. Main content ko ml-64 (256px) ka margin dena hoga taaki wo sidebar ke niche na chhup jaye */}
          <main className="flex-1 ml-64 min-h-screen p-8 bg-indigo-50/30">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}