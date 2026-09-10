import { db } from '@/lib/db';
import Link from 'next/link';
import { Plus, Edit, Eye, Package, Trash2 } from 'lucide-react';
import Image from 'next/image';

export default async function AdminProduits() {
  const products = await db.getProducts();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📦 Produits</h1>
          <p className="text-gray-500 mt-1">{products.length} produits en ligne</p>
        </div>
        <Link 
          href="/admin/produits/ajouter"
          className="bg-purple-900 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-purple-800 transition"
        >
          <Plus className="w-5 h-5" />
          Ajouter un produit
        </Link>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm">Total produits</p>
          <p className="text-2xl font-bold text-gray-800">{products.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">En stock</p>
          <p className="text-2xl font-bold text-gray-800">
            {products.filter((p: any) => p.stock > 0).length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-[#ff006e]">
          <p className="text-gray-500 text-sm">En promotion</p>
          <p className="text-2xl font-bold text-gray-800">
            {products.filter((p: any) => p.discount_percent > 0).length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-orange-500">
          <p className="text-gray-500 text-sm">Rupture de stock</p>
          <p className="text-2xl font-bold text-gray-800">
            {products.filter((p: any) => p.stock === 0).length}
          </p>
        </div>
      </div>

      {/* Tableau des produits */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-6 py-4 text-left">Image</th>
              <th className="px-6 py-4 text-left">Produit</th>
              <th className="px-6 py-4 text-left">Marque</th>
              <th className="px-6 py-4 text-left">Prix</th>
              <th className="px-6 py-4 text-left">Stock</th>
              <th className="px-6 py-4 text-left">Statut</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product: any) => (
              <tr key={product.id} className="border-b hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={product.name}
                        fill
                        className="object-contain p-1"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-6 h-6 text-gray-400" />
                      </div>
                    )}
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <p className="font-bold text-gray-800">{product.name}</p>
                  <p className="text-sm text-gray-500">{product.model}</p>
                </td>
                
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    product.brand === 'Apple' 
                      ? 'bg-gray-100 text-gray-800' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {product.brand}
                  </span>
                </td>
                
                <td className="px-6 py-4">
                  <p className="font-bold text-purple-900 text-lg">{product.price}€</p>
                  {product.original_price && (
                    <p className="text-sm text-gray-400 line-through">{product.original_price}€</p>
                  )}
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      product.stock > 10 ? 'bg-green-500' : 
                      product.stock > 0 ? 'bg-orange-500' : 'bg-red-500'
                    }`}></div>
                    <span className="font-medium">{product.stock}</span>
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {product.is_featured && (
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">
                        ⭐ Vedette
                      </span>
                    )}
                    {product.discount_percent > 0 && (
                      <span className="bg-[#ff006e] text-white px-2 py-1 rounded text-xs font-bold">
                        -{product.discount_percent}%
                      </span>
                    )}
                  </div>
                </td>
                
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Link 
                      href={`/produit/${product.id}`}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                      title="Voir"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link 
                      href={`/admin/produits/modifier/${product.id}`}
                      className="p-2 bg-yellow-100 text-yellow-600 rounded-lg hover:bg-yellow-200 transition"
                      title="Modifier"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <Link 
                      href={`/admin/produits/supprimer/${product.id}`}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}