import { db } from '@/lib/db';
import Link from 'next/link';
import { Eye, CheckCircle, Clock, Package, User, Calendar, Phone, Mail, ChevronDown } from 'lucide-react';

export default async function AdminCommandes() {
  const result = await db.query(`
    SELECT 
      o.*,
      json_agg(
        json_build_object(
          'product_name', oi.product_name,
          'quantity', oi.quantity,
          'price', oi.price
        )
      ) as items
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `);

  const orders = result.rows;
  const pendingCount = orders.filter((o: any) => o.status === 'pending').length;
  const completedCount = orders.filter((o: any) => o.status === 'completed').length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📦 Commandes</h1>
          <p className="text-sm text-gray-500">Gestion des commandes</p>
        </div>
        
        {/* Stats compact */}
        <div className="flex gap-2">
          <div className="bg-yellow-50 border border-yellow-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-bold text-yellow-700">{pendingCount}</span>
          </div>
          <div className="bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm font-bold text-green-700">{completedCount}</span>
          </div>
        </div>
      </div>

      {/* Tableau compact */}
      <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-3 py-2 text-left text-xs font-semibold w-12">N°</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Client</th>
                <th className="px-3 py-2 text-left text-xs font-semibold hidden md:table-cell">Produits</th>
                <th className="px-3 py-2 text-left text-xs font-semibold w-20">Total</th>
                <th className="px-3 py-2 text-left text-xs font-semibold w-24">Statut</th>
                <th className="px-3 py-2 text-left text-xs font-semibold hidden sm:table-cell w-28">Date</th>
                <th className="px-3 py-2 text-left text-xs font-semibold w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order: any) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  {/* N° */}
                  <td className="px-3 py-2">
                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-bold">
                      #{order.id}
                    </span>
                  </td>

                  {/* Client - compact */}
                  <td className="px-3 py-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3 text-gray-400" />
                        <span className="font-semibold text-gray-800 text-xs">{order.customer_name}</span>
                      </div>
                      <div className="text-xs text-gray-500 truncate max-w-[120px]">
                        {order.customer_email}
                      </div>
                      <div className="text-xs text-gray-400">
                        {order.customer_phone}
                      </div>
                    </div>
                  </td>

                  {/* Produits - hidden f mobile */}
                  <td className="px-3 py-2 hidden md:table-cell">
                    {order.items && order.items[0]?.product_name ? (
                      <div className="space-y-1">
                        {order.items.slice(0, 2).map((item: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                            <span className="text-gray-700 truncate max-w-[100px]">{item.product_name}</span>
                            <span className="text-gray-400">x{item.quantity}</span>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <span className="text-xs text-gray-400">+{order.items.length - 2} plus</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs">-</span>
                    )}
                  </td>

                  {/* Total */}
                  <td className="px-3 py-2">
                    <span className="text-sm font-bold text-purple-900">{order.total_amount}€</span>
                  </td>

                  {/* Statut */}
                  <td className="px-3 py-2">
                    {order.status === 'pending' ? (
                      <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-xs font-bold border border-yellow-200">
                        <Clock className="w-3 h-3" />
                        <span className="hidden sm:inline">En attente</span>
                        <span className="sm:hidden">⏳</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-200">
                        <CheckCircle className="w-3 h-3" />
                        <span className="hidden sm:inline">Livrée</span>
                        <span className="sm:hidden">✅</span>
                      </span>
                    )}
                  </td>

                  {/* Date - hidden f mobile */}
                  <td className="px-3 py-2 hidden sm:table-cell">
                    <div className="text-xs text-gray-500">
                      {new Date(order.created_at).toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: 'short',
                      })}
                      <br />
                      {new Date(order.created_at).toLocaleTimeString('fr-FR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1">
                      <Link 
                        href={`/admin/commandes/${order.id}`}
                        className="bg-blue-50 text-blue-600 p-1.5 rounded hover:bg-blue-100 transition border border-blue-200"
                        title="Voir"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                      
                      {order.status === 'pending' && (
                        <form action={`/api/admin/commandes/${order.id}/valider`} method="POST">
                          <button 
                            type="submit"
                            className="bg-green-50 text-green-600 p-1.5 rounded hover:bg-green-100 transition border border-green-200"
                            title="Valider"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state */}
        {orders.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <Package className="w-10 h-10 mx-auto mb-2 text-gray-300" />
            <p className="text-sm font-medium">Aucune commande</p>
          </div>
        )}
      </div>

      {/* Mobile cards - fach screen sghir b7al table */}
      <div className="lg:hidden space-y-2">
        {orders.map((order: any) => (
          <div key={order.id} className="bg-white rounded-xl shadow border border-gray-100 p-3">
            <div className="flex justify-between items-start mb-2">
              <div>
                <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-bold">
                  #{order.id}
                </span>
                <p className="font-semibold text-gray-800 text-sm mt-1">{order.customer_name}</p>
                <p className="text-xs text-gray-500">{order.customer_email}</p>
              </div>
              <span className="text-lg font-bold text-purple-900">{order.total_amount}€</span>
            </div>
            
            {order.items && order.items[0]?.product_name && (
              <div className="space-y-1 mb-2">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 text-xs bg-gray-50 px-2 py-1 rounded">
                    <span className="text-gray-700">{item.product_name}</span>
                    <span className="text-gray-400">x{item.quantity}</span>
                    <span className="text-purple-600 font-bold ml-auto">{item.price}€</span>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex justify-between items-center">
              {order.status === 'pending' ? (
                <span className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-xs font-bold border border-yellow-200">
                  <Clock className="w-3 h-3" />
                  En attente
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-200">
                  <CheckCircle className="w-3 h-3" />
                  Livrée
                </span>
              )}
              
              <div className="flex gap-1">
                <Link 
                  href={`/admin/commandes/${order.id}`}
                  className="bg-blue-50 text-blue-600 p-1.5 rounded hover:bg-blue-100 transition border border-blue-200"
                >
                  <Eye className="w-3.5 h-3.5" />
                </Link>
                {order.status === 'pending' && (
                  <form action={`/api/admin/commandes/${order.id}/valider`} method="POST">
                    <button 
                      type="submit"
                      className="bg-green-50 text-green-600 p-1.5 rounded hover:bg-green-100 transition border border-green-200"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}