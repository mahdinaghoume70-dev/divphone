import { db } from '@/lib/db';
import Link from 'next/link';

// Interface pour les params
interface PageProps {
  searchParams: Promise<{ id?: string }> | { id?: string };
}

export default async function ConfirmationPage({ searchParams }: PageProps) {
  // Attendre searchParams si c'est une Promise
  const resolvedSearchParams = await Promise.resolve(searchParams);
  const orderId = resolvedSearchParams.id;
  
  if (!orderId) {
    return (
      <div className="py-12 px-4 max-w-2xl mx-auto min-h-screen text-center">
        <h1 className="text-2xl text-red-600">Commande non trouvée</h1>
        <Link href="/services" className="text-purple-600 hover:underline mt-4 block">
          Retour aux produits
        </Link>
      </div>
    );
  }

  // Récupérer la commande
  const orderResult = await db.query('SELECT * FROM orders WHERE id = $1', [parseInt(orderId)]);
  const order = orderResult.rows[0];

  if (!order) {
    return (
      <div className="py-12 px-4 max-w-2xl mx-auto min-h-screen text-center">
        <h1 className="text-2xl text-red-600">Commande #{orderId} introuvable</h1>
        <Link href="/services" className="text-purple-600 hover:underline mt-4 block">
          Retour aux produits
        </Link>
      </div>
    );
  }

  // Récupérer les items de la commande avec les infos produits
  const itemsResult = await db.query(`
    SELECT oi.*, p.image_url, p.description, p.brand, p.model
    FROM order_items oi
    LEFT JOIN products p ON oi.product_id = p.id
    WHERE oi.order_id = $1
  `, [parseInt(orderId)]);
  
  const items = itemsResult.rows;

  return (
    <div className="py-12 px-4 max-w-3xl mx-auto min-h-screen">
      {/* Message de succès */}
      <div className="bg-green-100 border-2 border-green-400 rounded-2xl p-8 mb-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-3xl font-bold text-green-800 mb-2">Commande confirmée !</h1>
        <p className="text-green-700">Merci <strong>{order.customer_name}</strong>, votre commande a été enregistrée avec succès.</p>
        <p className="text-green-600 mt-2">N° de commande : <strong>#{order.id}</strong></p>
      </div>

      {/* Détails de la commande */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">📋 Informations client</h2>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Nom</p>
            <p className="font-semibold">{order.customer_name}</p>
          </div>
          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-semibold">{order.customer_email}</p>
          </div>
          <div>
            <p className="text-gray-500">Téléphone</p>
            <p className="font-semibold">{order.customer_phone || 'Non renseigné'}</p>
          </div>
          <div>
            <p className="text-gray-500">Date</p>
            <p className="font-semibold">{new Date(order.created_at).toLocaleString('fr-FR')}</p>
          </div>
        </div>
      </div>

      {/* Produits commandés */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">📦 Produits commandés</h2>
        
        {items.map((item: any) => (
          <div key={item.id} className="flex gap-4 py-4 border-b last:border-0">
            {/* Image du produit */}
            <div className="w-24 h-24 bg-gray-100 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
              {item.image_url ? (
                <img 
                  src={item.image_url} 
                  alt={item.product_name}
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <span className="text-gray-400 text-xs">Image</span>
              )}
            </div>

            {/* Infos produit */}
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{item.product_name}</h3>
              <p className="text-sm text-gray-500">{item.brand} {item.model}</p>
              <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm">
                  Quantité: <strong>{item.quantity}</strong>
                </span>
                <span className="text-lg font-bold text-purple-900">
                  {item.price}€ / unité
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-6 mb-8">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-700">Statut:</span>
          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-bold">
            {order.status === 'pending' ? '⏳ En attente' : order.status}
          </span>
        </div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-purple-200">
          <span className="text-xl font-bold text-gray-800">Total payé:</span>
          <span className="text-3xl font-bold text-purple-900">{order.total_amount}€</span>
        </div>
      </div>

      {/* Boutons */}
      <div className="flex gap-4 justify-center">
        <Link 
          href="/services" 
          className="bg-purple-900 text-white px-8 py-3 rounded-lg hover:bg-purple-800 transition"
        >
          Continuer mes achats
        </Link>
        <Link 
          href="/" 
          className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg hover:bg-gray-300 transition"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}