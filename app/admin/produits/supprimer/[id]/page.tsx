'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Trash2, AlertTriangle, Package } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  brand: string;
  model: string;
  price: number;
  stock: number;
  image_url: string;
  description: string;
}

export default function SupprimerProduit() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/admin/produits/${id}`);
      if (!response.ok) {
        throw new Error('Erreur HTTP');
      }
      const data = await response.json();
      if (data.product) {
        setProduct(data.product);
      } else {
        setError('Produit non trouvé');
      }
    } catch (err) {
      setError('Erreur lors du chargement du produit');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      const response = await fetch(`/api/admin/produits/${id}/supprimer`, {
        method: 'POST',
      });

      const data = await response.json();

      if (response.ok) {
        router.push('/admin/produits');
        router.refresh();
      } else {
        setError(data.error || 'Erreur lors de la suppression');
      }
    } catch (err) {
      setError('Erreur de connexion');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="text-center py-10">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <p className="text-red-600 font-medium">{error}</p>
        <Link 
          href="/admin/produits"
          className="mt-4 inline-block text-purple-900 hover:underline"
        >
          Retour aux produits
        </Link>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link 
          href="/admin/produits"
          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Supprimer le produit</h1>
          <p className="text-gray-500">Cette action est irréversible</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
          <strong>Erreur:</strong> {error}
        </div>
      )}

      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-red-800">Attention !</h2>
            <p className="text-red-600 text-sm">Vous êtes sur le point de supprimer ce produit définitivement.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-contain p-1"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-8 h-8 text-gray-400" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
            <p className="text-gray-500">{product.brand} - {product.model}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className="font-bold text-purple-900 text-lg">{product.price}€</span>
              <span className="text-sm text-gray-500">
                Stock: <span className={product.stock > 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                  {product.stock}
                </span>
              </span>
            </div>
          </div>
        </div>

        {product.description && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-gray-600 text-sm">{product.description}</p>
          </div>
        )}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
        <p className="text-yellow-800 text-sm text-center">
          <strong>ID #{product.id}</strong> - Toutes les données associées à ce produit seront supprimées.
        </p>
      </div>

      <div className="flex gap-4">
        <Link
          href="/admin/produits"
          className="flex-1 px-8 py-4 border-2 border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition text-center"
        >
          Annuler
        </Link>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="flex-1 bg-red-600 text-white py-4 rounded-xl font-bold hover:bg-red-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {deleting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Suppression...
            </>
          ) : (
            <>
              <Trash2 className="w-5 h-5" />
              Confirmer la suppression
            </>
          )}
        </button>
      </div>
    </div>
  );
}