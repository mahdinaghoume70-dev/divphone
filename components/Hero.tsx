'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Sparkles, Truck, Shield, Percent } from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Slides pour le carousel d'arrière-plan
  const slides = [
    '/images/maxresdefault (1).jpg',
    '/images/15p.webp',
    '/images/samsung25.jpg',
    '/images/iphone16.webp',
  ];

  // Changement automatique des slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[600px] md:h-[700px] w-full overflow-hidden">
      
      {/* Carousel d'images d'arrière-plan */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide}
            alt="Smartphones premium"
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Overlay dégradé */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

      {/* Contenu principal */}
      <div className="relative z-10 h-full max-w-6xl mx-auto px-4 md:px-8 flex flex-col justify-center">
        

        {/* Titre principal */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight">
          Bienvenue chez
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            SamPhone
          </span>
        </h1>

        {/* Sous-titre */}
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-xl leading-relaxed">
          Découvrez les meilleurs smartphones aux prix imbattables. Livraison rapide partout au Maroc !
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <Link
            href="/services"
            className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
          >
            Découvrir nos produits
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            href="/a-propos"
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300"
          >
            Nos promotions
          </Link>
        </div>

        {/* Avantages (stickers) */}
        <div className="grid grid-cols-3 gap-4 max-w-lg">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10 hover:bg-white/20 transition-all">
            <Truck className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
            <p className="text-white text-xs font-medium">Livraison 24-48h</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10 hover:bg-white/20 transition-all">
            <Shield className="w-6 h-6 text-green-400 mx-auto mb-1" />
            <p className="text-white text-xs font-medium">Garantie 1 an</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/10 hover:bg-white/20 transition-all">
            <Percent className="w-6 h-6 text-pink-400 mx-auto mb-1" />
            <p className="text-white text-xs font-medium">Jusqu'à -25%</p>
          </div>
        </div>
      </div>

      {/* Indicateur de scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Link href="#services" className="text-white/60 hover:text-white transition-colors">
          <ChevronDown className="w-8 h-8" />
        </Link>
      </div>

      {/* Points du carousel */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'w-8 bg-cyan-400' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}