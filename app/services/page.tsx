import { db } from '@/lib/db';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Truck, Shield, Check, ChevronDown, Smartphone, Filter } from 'lucide-react';

export default async function ServicesPage() {
  const products = await db.getProducts();
  
  // Séparer par marque
  const iphoneProducts = products.filter((p: any) => p.brand === 'Apple');
  const samsungProducts = products.filter((p: any) => p.brand === 'Samsung');
  const allProducts = products;

  return (
    <div className="min-h-screen bg-gray-50">


      <div className="max-w-6xl mx-auto px-4 py-12">
        
        {/* Filtres par marque */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Link href="#all" className="px-6 py-2 bg-purple-900 text-white rounded-full font-medium hover:bg-purple-800 transition">
            Tous les produits
          </Link>
          <Link href="#iphone" className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full font-medium hover:bg-gray-900 hover:text-white transition">
            <span className="mr-2">🍎</span>iPhone
          </Link>
          <Link href="#samsung" className="px-6 py-2 bg-blue-100 text-blue-700 rounded-full font-medium hover:bg-blue-600 hover:text-white transition">
            <span className="mr-2">📱</span>Samsung
          </Link>
        </div>

        {/* Section Tous les produits */}
        <section id="all" className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Filter className="w-6 h-6 text-purple-600" />
            Tous nos smartphones
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section iPhone */}
        <section id="iphone" className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🍎</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">iPhone</h2>
            <span className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full text-sm">
              {iphoneProducts.length} produits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {iphoneProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section Samsung */}
        <section id="samsung" className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">📱</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Samsung Galaxy</h2>
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
              {samsungProducts.length} produits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {samsungProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Section Promotions */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Star className="w-6 h-6 text-[#ff006e]" />
            Promotions en cours
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts
              .filter((p: any) => p.discount_percent > 0)
              .map((product: any) => (
                <ProductCard key={product.id} product={product} highlight />
              ))}
          </div>
        </section>

        {/* Info livraison */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 text-center">
          <Truck className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Livraison gratuite à partir de 500€</h3>
          <p className="text-gray-600">Toutes nos livraisons sont assurées et trackables en temps réel</p>
        </div>
      </div>
    </div>
  );
}

// Composant ProductCard
function ProductCard({ product, highlight = false }: { product: any; highlight?: boolean }) {
  return (
    <Link href={`/produit/${product.id}`} className="group block">
      <div className={`relative bg-white rounded-2xl border p-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
        highlight ? 'border-[#ff006e] shadow-md' : 'border-gray-200'
      }`}>
        
        {/* Badge discount */}
        {product.discount_percent > 0 && (
          <div className="absolute -top-3 -left-3 bg-[#ff006e] text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-sm transform -rotate-12 shadow-lg z-10 animate-pulse">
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
        <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-gray-50">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-contain p-3 group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-gray-400 text-4xl">📱</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-cyan-600 uppercase">{product.brand}</span>
          <h3 className="font-bold text-gray-800 text-sm truncate">{product.name}</h3>
          <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
          
          {/* Prix */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-purple-900">{product.price}€</span>
              {product.original_price && (
                <span className="text-sm text-gray-400 line-through">{product.original_price}€</span>
              )}
            </div>
            {product.discount_percent > 0 && (
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                -{product.discount_percent}%
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? 'bg-green-500' : 'bg-orange-500'}`}></div>
            {product.stock > 5 ? 'En stock' : `Plus que ${product.stock}`}
          </div>

          {/* Bouton */}
          <div className="pt-2">
            <span className="block w-full text-center bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-medium group-hover:bg-purple-900 group-hover:text-white transition-colors">
              Voir détails →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}