import { db } from '@/lib/db';
import Image from 'next/image';
import Link from 'next/link';

export default async function AboutPage() {
  const products = await db.getDiscountedProducts();

  return (
    <div className="min-h-screen bg-gray-50">
    

      <div className="max-w-6xl mx-auto px-4 py-12">
       
        {products.map((product: any) => (
          <div key={product.id} className="bg-white rounded-3xl border p-6 mb-8 shadow-lg">
            
            {/* Badge OFF */}
            <div className="inline-block bg-[#ff006e] text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-lg transform -rotate-12 mb-4">
              {product.discount_percent}%<br/>OFF
            </div>

            <div className="flex flex-col md:flex-row gap-8">
              
              {/* IMAGE */}
              <div className="w-full md:w-1/2 h-80 relative bg-gray-100 rounded-2xl overflow-hidden">
                <Image
                  src={product.image_url || '/images/bts.png'}
                  alt={product.name}
                  fill
                  className="object-contain p-4"
                />
              </div>

              {/* INFORMATIONS */}
              <div className="md:w-1/2 space-y-4">
                <h3 className="text-2xl font-bold">{product.name}</h3>
                <p className="text-gray-600">{product.description}</p>

                {/* Nouvelles informations */}
                <div className="grid grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl">
                  <p><span className="font-bold">Marque:</span> {product.brand}</p>
                  <p><span className="font-bold">Modèle:</span> {product.model}</p>
                  <p><span className="font-bold">Couleur:</span> {product.color || 'Non spécifié'}</p>
                  <p><span className="font-bold">Stockage:</span> {product.storage || 'Non spécifié'}</p>
                  <p><span className="font-bold">Écran:</span> {product.screen_size || 'Non spécifié'}</p>
                  <p><span className="font-bold">Stock:</span> {product.stock} unités</p>
                </div>

                {/* Prix */}
                <div className="flex items-center gap-4 py-2">
                  <span className="text-3xl font-bold text-purple-900">{product.price}€</span>
                  {product.original_price && (
                    <span className="text-xl text-gray-400 line-through">{product.original_price}€</span>
                  )}
                </div>

                {/* Bouton */}
                <Link 
                  href={`/produit/${product.id}`}
                  className="block bg-purple-900 text-white py-3 px-6 rounded-xl text-center font-bold hover:bg-purple-800"
                >
                  Voir Détails →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}