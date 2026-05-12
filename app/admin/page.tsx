import { db } from '@/lib/db';
import { ShoppingCart, Package, Users, DollarSign } from 'lucide-react';

export default async function AdminDashboard() {
  // Statistiques
  const ordersCount = await db.query('SELECT COUNT(*) FROM orders');
  const productsCount = await db.query('SELECT COUNT(*) FROM products');
  const totalRevenue = await db.query('SELECT COALESCE(SUM(total_amount), 0) FROM orders');
  const pendingOrders = await db.query("SELECT COUNT(*) FROM orders WHERE status = 'pending'");

  // Dernières commandes
  const recentOrders = await db.query(`
    SELECT o.*, 
      json_agg(oi.product_name) as products
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    GROUP BY o.id
    ORDER BY o.created_at DESC
    LIMIT 5
  `);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Commandes totales" 
          value={ordersCount.rows[0].count} 
          icon={<ShoppingCart className="w-6 h-6 text-blue-600" />}
          color="bg-blue-100"
        />
        <StatCard 
          title="Produits" 
          value={productsCount.rows[0].count} 
          icon={<Package className="w-6 h-6 text-green-600" />}
          color="bg-green-100"
        />
        <StatCard 
          title="Revenus" 
          value={`${totalRevenue.rows[0].coalesce}€`} 
          icon={<DollarSign className="w-6 h-6 text-purple-600" />}
          color="bg-purple-100"
        />
        <StatCard 
          title="En attente" 
          value={pendingOrders.rows[0].count} 
          icon={<Users className="w-6 h-6 text-orange-600" />}
          color="bg-orange-100"
        />
      </div>

      {/* Dernières commandes */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Dernières commandes</h2>
        
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">N°</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Client</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Produits</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Total</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Statut</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.rows.map((order: any) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-bold">#{order.id}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{order.customer_name}</p>
                  <p className="text-sm text-gray-500">{order.customer_email}</p>
                </td>
                <td className="px-4 py-3 text-sm">
                  {order.products?.filter(Boolean).join(', ')}
                </td>
                <td className="px-4 py-3 font-bold text-purple-900">{order.total_amount}€</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    order.status === 'pending' 
                      ? 'bg-yellow-100 text-yellow-700' 
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {order.status === 'pending' ? '⏳ En attente' : '✅ Livrée'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: string | number; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-4">
      <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}