import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default async function ProductPage({ params }: PageProps) {
  const resolvedParams = await Promise.resolve(params);
  const id = parseInt(resolvedParams.id);

  if (isNaN(id)) {
    notFound();
  }

  const product = await db.getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto min-h-screen">
      <div className="grid md:grid-cols-2 gap-12">
        {/* IMAGE GRANDE */}
        <div className="bg-gray-50 rounded-2xl h-[500px] relative overflow-hidden flex items-center justify-center">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-contain p-8"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Informations */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
            <p className="text-gray-600">{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-purple-900">{product.price}€</span>
            {product.discount_percent > 0 && (
              <>
                <span className="text-2xl text-gray-400 line-through">{product.original_price}€</span>
                <span className="bg-[#ff006e] text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{product.discount_percent}%
                </span>
              </>
            )}
          </div>

          <div className="space-y-2 bg-gray-50 p-4 rounded-xl">
            <p><span className="font-semibold">Marque:</span> {product.brand}</p>
            <p><span className="font-semibold">Modèle:</span> {product.model}</p>
            <p><span className="font-semibold">Stock:</span> {product.stock} unités</p>
          </div>

          {/* Formulaire de commande */}
          <form action="/api/commander" method="POST" className="space-y-4 pt-6 border-t">
            <input type="hidden" name="productId" value={product.id} />
            <input type="hidden" name="productName" value={product.name} />
            <input type="hidden" name="price" value={product.price} />

            <div>
              <label className="block text-sm font-medium mb-1">Votre nom</label>
              <input 
                type="text" 
                name="customerName" 
                required 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input 
                type="email" 
                name="customerEmail" 
                required 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Téléphone</label>
              <input 
                type="tel" 
                name="customerPhone" 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Quantité</label>
              <input 
                type="number" 
                name="quantity" 
                min="1" 
                max={product.stock} 
                defaultValue="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Commander maintenant
            </button>
          </form>

          <Link 
            href="/services" 
            className="block text-center text-purple-600 hover:underline"
          >
            ← Retour aux produits
          </Link>
        </div>
      </div>
    </div>
  );
}