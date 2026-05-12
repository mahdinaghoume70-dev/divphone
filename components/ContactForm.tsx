'use client';

import { useState } from 'react';
import { Send, CheckCircle, User, Mail, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    subject: '',
    message: '' 
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-10 animate-fadeIn">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-600 mb-2">Message envoyé !</h3>
        <p className="text-gray-600 mb-6">Merci de nous avoir contacté. Nous vous répondrons sous 24h.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-purple-900 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Nom */}
      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">Votre nom *</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Jean Dupont"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
          />
        </div>
      </div>

      {/* Email */}
      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">Votre email *</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            placeholder="jean@exemple.com"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
          />
        </div>
      </div>

      {/* Sujet */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
        <select
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all bg-white"
        >
          <option value="">Sélectionnez un sujet...</option>
          <option value="commande">Question sur une commande</option>
          <option value="produit">Information produit</option>
          <option value="prix">Demande de prix</option>
          <option value="sav">Service après-vente</option>
          <option value="autre">Autre</option>
        </select>
      </div>

      {/* Message */}
      <div className="relative">
        <label className="block text-sm font-medium text-gray-700 mb-1">Votre message *</label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <textarea
            placeholder="Décrivez votre demande en détail..."
            required
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none"
          />
        </div>
      </div>

      {/* Bouton envoyer */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-purple-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-800 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === 'submitting' ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Envoyer le message
          </>
        )}
      </button>

      {status === 'error' && (
        <p className="text-red-600 text-center bg-red-50 p-3 rounded-lg">
          ❌ Erreur lors de l'envoi. Veuillez réessayer.
        </p>
      )}
    </form>
  );
}