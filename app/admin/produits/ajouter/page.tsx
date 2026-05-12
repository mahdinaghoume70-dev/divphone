'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function AjouterProduit() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    brand: 'Apple',
    model: '',
    price: '',
    original_price: '',
    discount_percent: '0',
    stock: '',
    description: '',
    image_url: '',
    is_featured: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        name: formData.name,
        brand: formData.brand,
        model: formData.model,
        price: parseFloat(formData.price),
        original_price: formData.original_price ? parseFloat(formData.original_price) : null,
        discount_percent: parseInt(formData.discount_percent || '0'),
        stock: parseInt(formData.stock),
        description: formData.description,
        image_url: formData.image_url || null,
        is_featured: formData.is_featured,
      };

      console.log('=== PAYLOAD ENVOYÉ ===');
      console.log(JSON.stringify(payload, null, 2));

      const response = await fetch('/api/admin/produits/ajouter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      console.log('=== RÉPONSE REÇUE ===');
      console.log('Status:', response.status);
      console.log('Status Text:', response.statusText);
      console.log('Content-Type:', response.headers.get('content-type'));
      console.log('URL:', response.url);

      // Check wach réponse JSON wla HTML
      const contentType = response.headers.get('content-type');
      
      if (!contentType?.includes('application/json')) {
        const text = await response.text();
        console.error('=== RÉPONSE HTML (non-JSON) ===');
        console.error(text.substring(0, 500));
        throw new Error(`Erreur ${response.status}: L'API a retourné du HTML au lieu de JSON. Vérifiez que le fichier route.ts existe dans app/api/admin/produits/ajouter/`);
      }

      const result = await response.json();
      console.log('=== RÉSULTAT JSON ===');
      console.log(result);

      if (!response.ok) {
        throw new Error(result.error || `Erreur HTTP ${response.status}`);
      }

      console.log('=== SUCCÈS ! Redirection... ===');
      router.push('/admin/produits');
      router.refresh();

    } catch (err: any) {
      console.error('=== ERREUR COMPLÈTE ===');
      console.error(err);
      setError(err.message || 'Erreur lors de l\'ajout du produit');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-800">Ajouter un produit</h1>
          <p className="text-gray-500">Remplissez les informations du nouveau smartphone</p>
        </div>
      </div>

      {/* Message d'erreur */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
          <strong>Erreur:</strong> {error}
        </div>
      )}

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
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="iPhone 15 Pro Max"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Marque */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Marque *
            </label>
            <select
              name="brand"
              value={formData.brand}
              onChange={handleChange}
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
              name="model"
              required
              value={formData.model}
              onChange={handleChange}
              placeholder="15 Pro Max"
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
              name="price"
              step="0.01"
              required
              value={formData.price}
              onChange={handleChange}
              placeholder="999.99"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Prix original */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prix original (€) (optionnel)
            </label>
            <input
              type="number"
              name="original_price"
              step="0.01"
              value={formData.original_price}
              onChange={handleChange}
              placeholder="1199.99"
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
              name="discount_percent"
              min="0"
              max="100"
              value={formData.discount_percent}
              onChange={handleChange}
              placeholder="0"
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
              name="stock"
              min="0"
              required
              value={formData.stock}
              onChange={handleChange}
              placeholder="10"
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
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="/images/iphone15.jpg"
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
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Description du produit..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          {/* Featured */}
          <div className="md:col-span-2 flex items-center gap-3">
            <input
              type="checkbox"
              name="is_featured"
              id="featured"
              checked={formData.is_featured}
              onChange={handleChange}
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
            disabled={loading}
            className="flex-1 bg-purple-900 text-white py-3 rounded-xl font-bold hover:bg-purple-800 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Ajout en cours...
              </>
            ) : (
              <>
                <Plus className="w-5 h-5" />
                Ajouter le produit
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}