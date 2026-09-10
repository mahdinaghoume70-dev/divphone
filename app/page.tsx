import Hero from '@/components/Hero';
import ProductCarousel from '@/components/ProductCarousel';
import { db } from '@/lib/db';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Smartphone, Cpu, Camera, Battery, ChevronRight, Star, Truck, Shield, RotateCcw, Headphones } from 'lucide-react';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const products = await db.getFeaturedProducts();
  const allProducts = await db.getProducts();

  // Séparer iPhone et Samsung
  const iphoneProducts = allProducts.filter((p: any) => p.brand === 'Apple');
  const samsungProducts = allProducts.filter((p: any) => p.brand === 'Samsung');

  return (
    <div>
      <Hero />

      {/* Section Nos Services avec Carousel */}
      <section id="services" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-cyan-600 font-semibold text-sm uppercase tracking-wider">Nos Produits</span>
            <h2 className="text-4xl text-purple-900 font-bold mt-2">
              En Vedette
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Découvrez notre sélection de smartphones premium aux meilleurs prix du marché
            </p>
          </div>
          
          {products && products.length > 0 ? (
            <ProductCarousel products={products} />
          ) : (
            <p className="text-center text-gray-500">Aucun produit en vedette</p>
          )}

          <div className="text-center mt-8">
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 text-purple-900 font-semibold hover:text-cyan-600 transition-colors"
            >
              Voir tous les produits <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section iPhone */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">iPhone</h2>
              </div>
              <p className="text-gray-500 ml-1">La puissance. La beauté. L'iPhone.</p>
            </div>
            <Link 
              href="/services" 
              className="hidden md:flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors"
            >
              Voir tout <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {iphoneProducts.slice(0, 3).map((product: any) => (
              <Link href={`/produit/${product.id}`} key={product.id} className="group">
                <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-64 mb-4 rounded-xl overflow-hidden bg-white">
                    <Image
                      src={product.image_url || '/images/iphone16.webp'}
                      alt={product.name}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-900">{product.price}€</span>
                    {product.discount_percent > 0 && (
                      <span className="bg-[#ff006e] text-white text-xs font-bold px-3 py-1 rounded-full">
                        -{product.discount_percent}%
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Features iPhone */}
          <div className="mt-12 grid md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Cpu className="w-8 h-8 text-gray-700 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">Puce A17 Pro</h4>
                <p className="text-sm text-gray-500">Performance exceptionnelle</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Camera className="w-8 h-8 text-gray-700 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">Caméra Pro</h4>
                <p className="text-sm text-gray-500">Photos professionnelles</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Battery className="w-8 h-8 text-gray-700 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">Autonomie</h4>
                <p className="text-sm text-gray-500">Jusqu'à 29h de vidéo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="w-8 h-8 text-gray-700 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">Titanium</h4>
                <p className="text-sm text-gray-500">Design robuste et léger</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Samsung */}
      <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Samsung Galaxy</h2>
              </div>
              <p className="text-gray-500 ml-1">L'innovation sans limites</p>
            </div>
            <Link 
              href="/services" 
              className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors"
            >
              Voir tout <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {samsungProducts.slice(0, 3).map((product: any) => (
              <Link href={`/produit/${product.id}`} key={product.id} className="group">
                <div className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-blue-100">
                  <div className="relative h-64 mb-4 rounded-xl overflow-hidden bg-gray-50">
                    <Image
                      src={product.image_url || '/images/samsung25.jpg'}
                      alt={product.name}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">{product.price}€</span>
                    {product.discount_percent > 0 && (
                      <span className="bg-[#ff006e] text-white text-xs font-bold px-3 py-1 rounded-full">
                        -{product.discount_percent}%
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Features Samsung */}
          <div className="mt-12 grid md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Cpu className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">Snapdragon 8 Gen 3</h4>
                <p className="text-sm text-gray-500">Puissance maximale</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Camera className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">IA ProVisual</h4>
                <p className="text-sm text-gray-500">Photos intelligentes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Battery className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">5000 mAh</h4>
                <p className="text-sm text-gray-500">Batterie longue durée</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-gray-800">S Pen intégré</h4>
                <p className="text-sm text-gray-500">Créativité sans limites</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pourquoi nous choisir */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-center mb-12 font-bold">
            Pourquoi choisir divPhone ?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Livraison Rapide</h3>
              <p className="text-gray-400 text-sm">24-48h partout au Maroc</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Garantie 1 An</h3>
              <p className="text-gray-400 text-sm">Tous nos produits garantis</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Retour Facile</h3>
              <p className="text-gray-400 text-sm">7 jours satisfait ou remboursé</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold mb-2">Support 24/7</h3>
              <p className="text-gray-400 text-sm">À votre service jour et nuit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl text-purple-900 text-center mb-10 font-bold">
            Ce que disent nos clients
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-600 mb-4">"Livraison ultra rapide, iPhone 15 Pro reçu en parfait état. Je recommande divPhone !"</p>
              <p className="font-bold text-gray-800">- Ahmed K.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-600 mb-4">"Les meilleurs prix du Maroc. J'ai comparé partout, divPhone est imbattable."</p>
              <p className="font-bold text-gray-800">- Sarah M.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-gray-600 mb-4">"Service client exceptionnel. Ils m'ont aidé à choisir le bon Samsung. Merci !"</p>
              <p className="font-bold text-gray-800">- Youssef B.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Prêt à trouver votre smartphone ?</h2>
          <p className="text-xl text-purple-200 mb-8">Des milliers de clients satisfaits nous font confiance</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/services" 
              className="bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Explorer les produits
            </Link>
            <Link 
              href="/contact" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}