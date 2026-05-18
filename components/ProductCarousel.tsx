'use client';

import { useState, useEffect, useCallback } from 'react';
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
  description: string;
}

interface ProductCarouselProps {
  products: Product[];
}

export default function ProductCarousel({ products }: ProductCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Vérification : si pas de produits, ne rien afficher
  if (!products || products.length === 0) {
    return <p className="text-center text-gray-500">Aucun produit disponible</p>;
  }

  const itemsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(products.length / itemsPerPage));

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalPages);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, totalPages]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, totalPages]);

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Calculer les produits visibles
  const startIndex = currentIndex * itemsPerPage;
  const visibleProducts = products.slice(startIndex, startIndex + itemsPerPage);

  // Si moins de 4 produits, compléter avec les premiers
  const displayProducts = visibleProducts.length < itemsPerPage 
    ? [...visibleProducts, ...products.slice(0, itemsPerPage - visibleProducts.length)]
    : visibleProducts;

  return (
    <div className="relative max-w-6xl mx-auto px-12">
      {/* Flèche gauche */}
      <button
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-900 hover:bg-cyan-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-10"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      {/* Conteneur des produits */}
      <div className="overflow-hidden py-4">
        <div className="flex gap-6 transition-all duration-500 ease-in-out">
          {displayProducts.map((product, index) => (
            <div key={`${product.id}-${index}`} className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0">
              <Link href={`/produit/${product.id}`} className="block">
                <div className="relative bg-white rounded-2xl border border-gray-200 p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  
                  {product.discount_percent > 0 && (
                    <div className="absolute -top-2 -left-2 bg-[#ff006e] text-white rounded-full w-14 h-14 flex items-center justify-center font-bold text-xs transform -rotate-12 shadow-lg z-10">
                      {product.discount_percent}%<br/>OFF
                    </div>
                  )}

                  <div className="absolute top-0 right-0 w-14 h-14 overflow-hidden rounded-tr-2xl">
                    <div className="absolute top-2 right-[-28px] bg-orange-500 text-white text-[10px] font-bold py-0.5 px-8 transform rotate-45">
                      NEW
                    </div>
                  </div>

                  <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="object-contain p-3 group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-gray-400 font-medium">{product.brand}</span>
                    )}
                  </div>

                  <h3 className="text-center font-bold text-gray-800 mb-2 text-sm truncate">{product.name}</h3>
                  <p className="text-center text-xs text-gray-500 mb-3 truncate">{product.description}</p>

                  <div className="flex items-center justify-center gap-2">
                    <span className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-sm font-bold">
                      {product.price}€
                    </span>
                    {product.discount_percent > 0 && product.original_price && (
                      <span className="text-gray-400 line-through text-sm">
                        {product.original_price}€
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Flèche droite */}
      <button
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-900 hover:bg-cyan-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-10"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      {/* Points indicateurs */}
      <div className="flex justify-center gap-3 mt-6">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-8 h-3 bg-cyan-500'
                : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}