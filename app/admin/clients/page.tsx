import { db } from '@/lib/db';
import Link from 'next/link';
import { Users, Mail, Phone, ShoppingBag, Calendar } from 'lucide-react';

export default async function AdminClients() {
  // Récupérer les clients avec leurs commandes
  const result = await db.query(`
    SELECT 
      o.customer_name,
      o.customer_email,
      o.customer_phone,
      COUNT(DISTINCT o.id) as total_orders,
      SUM(o.total_amount) as total_spent,
      MAX(o.created_at) as last_order,
      json_agg(
        json_build_object(
          'id', o.id,
          'total', o.total_amount,
          'date', o.created_at,
          'status', o.status
        ) ORDER BY o.created_at DESC
      ) as orders
    FROM orders o
    GROUP BY o.customer_name, o.customer_email, o.customer_phone
    ORDER BY total_spent DESC
  `);

  const clients = result.rows;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">👥 Clients</h1>
          <p className="text-gray-500 mt-1">{clients.length} clients enregistrés</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <Users className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-blue-100">Total clients</p>
          <p className="text-3xl font-bold">{clients.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <ShoppingBag className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-purple-100">Commandes totales</p>
          <p className="text-3xl font-bold">
            {clients.reduce((acc: number, c: any) => acc + parseInt(c.total_orders), 0)}
          </p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <p className="text-green-100">Revenus totaux</p>
          <p className="text-3xl font-bold">
            {clients.reduce((acc: number, c: any) => acc + parseFloat(c.total_spent), 0).toFixed(2)}€
          </p>
        </div>
      </div>

      {/* Liste des clients */}
      <div className="space-y-4">
        {clients.map((client: any, index: number) => (
          <div key={index} className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Info client */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {client.customer_name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{client.customer_name}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" /> {client.customer_email}
                    </span>
                    {client.customer_phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-4 h-4" /> {client.customer_phone}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Stats client */}
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-900">{client.total_orders}</p>
                  <p className="text-xs text-gray-500">Commandes</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{parseFloat(client.total_spent).toFixed(2)}€</p>
                  <p className="text-xs text-gray-500">Dépensé</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-700">
                    {new Date(client.last_order).toLocaleDateString('fr-FR')}
                  </p>
                  <p className="text-xs text-gray-500">Dernière commande</p>
                </div>
              </div>
            </div>

            {/* Historique des commandes */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm font-semibold text-gray-700 mb-3">Historique des commandes :</p>
              <div className="flex flex-wrap gap-2">
                {client.orders?.slice(0, 3).map((order: any, idx: number) => (
                  <Link 
                    key={idx}
                    href={`/admin/commandes`}
                    className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-sm transition"
                  >
                    <span className="font-bold">#{order.id}</span>
                    <span className="text-gray-500 mx-2">|</span>
                    <span className="text-purple-700 font-medium">{order.total}€</span>
                    <span className={`ml-2 px-2 py-0.5 rounded text-xs ${
                      order.status === 'pending' 
                        ? 'bg-yellow-100 text-yellow-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {order.status === 'pending' ? 'En attente' : 'Livrée'}
                    </span>
                  </Link>
                ))}
                {client.orders?.length > 3 && (
                  <span className="text-gray-400 text-sm px-3 py-2">
                    +{client.orders.length - 3} autres
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}