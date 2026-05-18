'use client';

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

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/produit/${product.id}`} className="block">
      <div className="relative bg-white rounded-2xl border border-gray-300 p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
        
        {/* Badge discount */}
        {product.discount_percent > 0 && (
          <div className="absolute -top-3 -left-3 bg-[#ff006e] text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-sm transform -rotate-12 shadow-lg z-10">
            {product.discount_percent}%<br/>OFF
          </div>
        )}

        {/* Badge NEW */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
          <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold py-1 px-8 transform rotate-45 translate-x-6 translate-y-2">
            NEW
          </div>
        </div>

        {/* Image */}
        <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-gray-100">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-gray-400">{product.name}</span>
            </div>
          )}
        </div>

        {/* Info */}
        <h3 className="text-center font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-center text-xs text-gray-500 mb-3 line-clamp-2">{product.description}</p>

        {/* Prix */}
        <div className="flex gap-2 justify-center items-center">
          <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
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
  );
}