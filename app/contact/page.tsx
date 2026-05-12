import ContactForm from '@/components/ContactForm';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact - divPhone',
  description: 'Contactez divPhone pour toute question ou commande',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
    

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Colonne gauche : Informations */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Carte Téléphone */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Téléphone</h3>
              <p className="text-gray-600 text-sm mb-3">Disponible du lundi au samedi</p>
              <a href="tel:+212612345678" className="text-green-600 font-semibold hover:underline">
                +212 6 12 34 56 78
              </a>
              <p className="text-gray-500 text-xs mt-1">Appel & WhatsApp</p>
            </div>

            {/* Carte Email */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Email</h3>
              <p className="text-gray-600 text-sm mb-3">Réponse sous 24h</p>
              <a href="mailto:contact@divphone.ma" className="text-blue-600 font-semibold hover:underline">
                contact@divphone.ma
              </a>
              <p className="text-gray-500 text-xs mt-1">Support & Commandes</p>
            </div>

            {/* Carte Adresse */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Adresse</h3>
              <p className="text-gray-600 text-sm mb-3">Notre magasin principal</p>
              <p className="text-gray-800 font-medium">
                123 Avenue Mohammed V
              </p>
              <p className="text-gray-600">Casablanca, Maroc</p>
            </div>

            {/* Carte Horaires */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Horaires</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Lundi - Samedi</span>
                  <span className="font-semibold text-gray-800">9h00 - 20h00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dimanche</span>
                  <span className="font-semibold text-gray-800">10h00 - 18h00</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="text-gray-600">Jours fériés</span>
                  <span className="font-semibold text-orange-600">Sur rendez-vous</span>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct */}
            <a 
              href="https://wa.me/212612345678?text=Bonjour%20divPhone%2C%20j'ai%20une%20question"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all flex items-center gap-4 group"
            >
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-lg">WhatsApp Direct</h3>
                <p className="text-green-100 text-sm">Réponse rapide garantie</p>
              </div>
            </a>
          </div>

          {/* Colonne droite : Formulaire */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Envoyez-nous un message</h2>
              <p className="text-gray-500 mb-8">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
              </p>

              <ContactForm />

              {/* Note en bas */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <p className="text-gray-500 text-sm text-center">
                  🔒 Vos informations sont sécurisées et ne seront jamais partagées.
                </p>
              </div>
            </div>

            {/* Carte Google Maps (placeholder) */}
            <div className="mt-8 bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="h-64 bg-gray-200 flex items-center justify-center relative">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                  <p className="text-gray-500">Carte Google Maps</p>
                  <p className="text-gray-400 text-sm">123 Avenue Mohammed V, Casablanca</p>
                </div>
                {/* Overlay pour simuler une carte */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-cyan-100 opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}