'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  price: number;
  original_price?: number;
  discount_percent: number;
  image_url: string;
  brand: string;
  model: string;
  description: string;
}

export default function RechercheContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (query) {
      searchProducts(query);
    }
  }, [query]);

  const searchProducts = async (searchTerm: string) => {
    setLoading(true);
    setSearched(true);
    
    try {
      const response = await fetch(`/api/recherche?q=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Erreur:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const searchTerm = formData.get('search') as string;
    
    if (searchTerm.trim()) {
      window.location.href = `/recherche?q=${encodeURIComponent(searchTerm)}`;
    }
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto min-h-screen">
      {/* Barre de recherche grande */}
      <div className="max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl text-purple-900 text-center mb-6">Recherche</h1>
        
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            name="search"
            defaultValue={query}
            placeholder="Rechercher un produit (iPhone, Samsung, etc.)..."
            className="w-full px-6 py-4 border-2 border-purple-200 rounded-full text-lg focus:outline-none focus:border-purple-500 pr-16"
          />
          <button 
            type="submit"
            className="absolute right-2 top-2 bg-purple-900 text-white p-2 rounded-full hover:bg-purple-800 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
          </button>
        </form>
      </div>

      {/* Résultats */}
      {loading && (
        <div className="text-center py-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">Recherche en cours...</p>
        </div>
      )}

      {!loading && searched && (
        <>
          <p className="text-gray-600 mb-6 text-center">
            {products.length} résultat(s) pour "<strong>{query}</strong>"
          </p>

          {products.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg">Aucun produit trouvé.</p>
              <p className="text-gray-400 mt-2">Essayez avec d'autres mots-clés.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Link href={`/produit/${product.id}`} key={product.id} className="block">
                  <div className="relative bg-white rounded-2xl border border-gray-300 p-4 hover:shadow-xl transition-shadow">
                    {product.discount_percent > 0 && (
                      <div className="absolute -top-3 -left-3 bg-[#ff006e] text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-sm transform -rotate-12 shadow-lg z-10">
                        {product.discount_percent}%<br/>OFF
                      </div>
                    )}

                    <div className="h-48 mb-4 overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center relative">
                      {product.image_url ? (
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-contain p-2"
                        />
                      ) : (
                        <span className="text-gray-400">{product.name}</span>
                      )}
                    </div>

                    <h3 className="text-center font-bold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-center text-sm text-gray-500 mb-3">{product.brand} {product.model}</p>

                    <div className="flex gap-2 justify-center">
                      <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                        {product.price}€
                      </span>
                    </div>

                    {product.discount_percent > 0 && product.original_price && (
                      <p className="text-center text-sm text-gray-500 line-through mt-2">
                        {product.original_price}€
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}