'use client';

import { Trash2 } from 'lucide-react';

export default function DeleteButton() {
  return (
    <button 
      type="submit"
      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
      title="Supprimer"
      onClick={(e) => {
        if (!confirm('Supprimer ce produit ?')) {
          e.preventDefault();
        }
      }}
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}