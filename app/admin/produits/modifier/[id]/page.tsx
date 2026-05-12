'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  brand: string;
  model: string;
  price: number;
  original_price: number | null;
  discount_percent: number;
  stock: number;
  description: string;
  image_url: string;
  is_featured: boolean;
}

export default function ModifierProduit() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/produits/${id}`);
      const data = await response.json();
      setProduct(data.product);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    
    setSaving(true);

    try {
      const response = await fetch(`/api/admin/produits/${id}/modifier`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });

      if (response.ok) {
        router.push('/admin/produits');
        router.refresh();
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900"></div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-10 text-gray-500">Produit non trouvé</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link 
          href="/admin/produits"
          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Modifier le produit</h1>
          <p className="text-gray-500">ID: #{product.id}</p>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8">
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Nom */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nom du produit *
            </label>
            <input
              type="text"
              required
              value={product.name}
              onChange={(e) => setProduct({...product, name: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Marque */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Marque *
            </label>
            <select
              value={product.brand}
              onChange={(e) => setProduct({...product, brand: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            >
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="Xiaomi">Xiaomi</option>
              <option value="Huawei">Huawei</option>
            </select>
          </div>

          {/* Modèle */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Modèle *
            </label>
            <input
              type="text"
              required
              value={product.model}
              onChange={(e) => setProduct({...product, model: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Prix */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prix (€) *
            </label>
            <input
              type="number"
              step="0.01"
              required
              value={product.price}
              onChange={(e) => setProduct({...product, price: parseFloat(e.target.value)})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Prix original */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prix original (€)
            </label>
            <input
              type="number"
              step="0.01"
              value={product.original_price || ''}
              onChange={(e) => setProduct({...product, original_price: e.target.value ? parseFloat(e.target.value) : null})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Discount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Réduction (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={product.discount_percent}
              onChange={(e) => setProduct({...product, discount_percent: parseInt(e.target.value)})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock *
            </label>
            <input
              type="number"
              min="0"
              required
              value={product.stock}
              onChange={(e) => setProduct({...product, stock: parseInt(e.target.value)})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL de l'image
            </label>
            <div className="relative">
              <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={product.image_url}
                onChange={(e) => setProduct({...product, image_url: e.target.value})}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={4}
              value={product.description}
              onChange={(e) => setProduct({...product, description: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          {/* Featured */}
          <div className="md:col-span-2 flex items-center gap-3">
            <input
              type="checkbox"
              id="featured"
              checked={product.is_featured}
              onChange={(e) => setProduct({...product, is_featured: e.target.checked})}
              className="w-5 h-5 text-purple-600 rounded"
            />
            <label htmlFor="featured" className="text-sm font-medium text-gray-700">
              Mettre en vedette sur la page d'accueil
            </label>
          </div>
        </div>

        {/* Boutons */}
        <div className="flex gap-4 mt-8 pt-6 border-t">
          <Link
            href="/admin/produits"
            className="px-8 py-3 border border-gray-300 rounded-xl font-medium hover:bg-gray-50 transition"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 bg-purple-900 text-white py-3 rounded-xl font-bold hover:bg-purple-800 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Sauvegarde...
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                Sauvegarder les modifications
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}