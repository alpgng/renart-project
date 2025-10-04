"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { ProductWithPrice } from "../types/product";
import ProductCarousel from "../components/ProductCarousel";
import "../styles/globals.css";
import "../styles/carousel.css";

export default function Home() {
  const [products, setProducts] = useState<ProductWithPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/api/products");
        setProducts(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(
          "Ürünleri yüklerken bir hata oluştu. Lütfen daha sonra tekrar deneyin."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-nunito">
      <div className="w-full max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-normal mb-10">Product List</h1>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-500"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 p-4 rounded-md text-center text-red-600">
            {error}
          </div>
        ) : (
          <div className="mt-8">
            <ProductCarousel products={products} />
          </div>
        )}
      </div>
    </main>
  );
}
