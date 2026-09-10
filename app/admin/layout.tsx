import Link from 'next/link';
import { LayoutDashboard, ShoppingCart, Package, Users, Home, LogOut } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white fixed h-full">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-xl font-bold">
            <span className="text-cyan-400">Sam</span>Phone
          </h1>
          <p className="text-gray-400 text-xs">Panel Admin</p>
        </div>

        <nav className="p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          <Link href="/admin/commandes" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800">
            <ShoppingCart className="w-5 h-5" />
            <span>Commandes</span>
          </Link>
          <Link href="/admin/produits" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800">
            <Package className="w-5 h-5" />
            <span>Produits</span>
          </Link>
          <Link href="/admin/clients" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800">
            <Users className="w-5 h-5" />
            <span>Clients</span>
          </Link>

          <div className="pt-4 mt-4 border-t border-gray-800">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800">
              <Home className="w-5 h-5" />
              <span>Retour au site</span>
            </Link>
          </div>
        </nav>
      </aside>

      {/* Contenu */}
      <main className="ml-64 flex-1 p-8">
        {children}
      </main>
    </div>
  );
}