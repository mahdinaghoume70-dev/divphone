'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Phone, Search, Menu, X, Shield } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  // ⬇️ ZID HADI: Check wach login wla admin
  const isAuthPage = pathname === '/login' || pathname?.startsWith('/admin');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/recherche?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/services', label: 'Services' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/contact', label: 'Contact' },
  ];

  // ⬇️ ZID HADI: Ila login wla admin, ma returni-sh Navbar
  if (isAuthPage) {
    return null;
  }

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-gray-300 px-4 py-2">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[12px] border-l-cyan-500 border-b-[6px] border-b-transparent"></div>
            </div>
            <span className="text-xl font-light">
              <span className="text-cyan-600 font-normal">div</span>
              <span className="text-gray-600">Phone</span>
            </span>
          </Link>

          {/* Barre de recherche */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative w-64 focus-within:w-80 transition-all duration-300">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher..."
              className="w-full px-4 py-1.5 pl-9 border border-gray-400 rounded-full text-sm bg-white/80 focus:bg-white focus:outline-none focus:border-purple-500 transition-all duration-300"
            />
            <Search size={14} className="absolute left-3 text-gray-500" />
            <button type="submit" className="absolute right-1 bg-purple-900 text-white px-3 py-0.5 rounded-full text-xs hover:bg-purple-700 transition-colors">
              OK
            </button>
          </form>

          {/* Réseaux sociaux + Admin */}
          <div className="flex gap-2 items-center">
            <a href="tel:+212612345678" className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200">
              <Phone size={14} />
            </a>
            <a href="https://instagram.com/divphone" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white hover:scale-110 hover:-translate-y-0.5 transition-all duration-200">
              <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <Link
              href="/login"
              className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700 hover:scale-110 hover:-translate-y-0.5 transition-all duration-200"
              title="Panel Admin"
            >
              <Shield size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-md px-4 py-3">
        <div className="max-w-6xl mx-auto flex justify-center items-center relative">
          <div className="md:hidden absolute left-0">
            <button onClick={() => setIsOpen(!isOpen)} className="text-purple-900 p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <div className="transition-transform duration-300">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </div>
            </button>
          </div>

          <ul className={`md:flex gap-1 ${isOpen ? 'flex flex-col absolute bg-white w-full left-0 top-14 p-4 shadow-lg z-50 animate-fadeIn' : 'hidden md:flex'}`}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`
                      relative px-5 py-2 rounded-lg block transition-all duration-300
                      ${isActive
                        ? 'text-cyan-600 bg-cyan-50 font-semibold'
                        : 'text-purple-900 hover:text-cyan-600 hover:bg-gray-50'
                      }
                    `}
                  >
                    <span className="relative z-10">{link.label}</span>
                    <span className={`
                      absolute bottom-1 left-1/2 h-0.5 bg-cyan-500 rounded-full transition-all duration-300 -translate-x-1/2
                      ${isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'}
                    `}></span>
                  </Link>
                </li>
              );
            })}
            <li className="md:hidden">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-purple-900 hover:text-cyan-600 hover:bg-gray-50 transition-all"
              >
                <Shield size={16} />
                Panel Admin
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}