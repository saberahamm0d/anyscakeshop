'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    title: "Any's Cake Shop",
    subtitle: "Brahmanbaria's Premier Cake Designer",
    description: "Handcrafted cakes and desserts made with love",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&q=80",
    cta: "View Menu",
    ctaLink: "/menu",
  },
  {
    id: 2,
    title: "Custom Designs",
    subtitle: "Made to Order",
    description: "From birthdays to weddings, we create edible masterpieces",
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=1920&q=80",
    cta: "Order Now",
    ctaLink: "/contact",
  },
  {
    id: 3,
    title: "Freshly Baked Daily",
    subtitle: "Premium Ingredients",
    description: "We use only the finest chocolates, butter, and fresh fruits",
    image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=1920&q=80",
    cta: "Our Flavors",
    ctaLink: "/menu",
  },
  {
    id: 4,
    title: "Wedding Cakes",
    subtitle: "Elegant Designs",
    description: "Make your special day memorable with our stunning wedding cakes",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=1920&q=80",
    cta: "Explore",
    ctaLink: "/shop-by-occasion/weddings",
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrev = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    goToSlide((currentSlide + 1) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {slides.map(
          (slide, index) =>
            index === currentSlide && (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url("${slide.image}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                
                <div className="relative h-full container mx-auto px-4 flex items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="max-w-2xl text-white ml-0 md:ml-12 lg:ml-20"
                  >
                    <p className="text-xs md:text-sm font-medium mb-4 tracking-[0.3em] uppercase text-orange-200">
                      {slide.subtitle}
                    </p>
                    <h1 
                      className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                      style={{ fontFamily: 'Aileron, sans-serif' }}
                    >
                      {slide.title}
                    </h1>
                    <p className="text-base md:text-lg text-gray-200 mb-10 max-w-lg">
                      {slide.description}
                    </p>
                    <Link
                      href={slide.ctaLink}
                      className="inline-block bg-primary-500 text-white px-8 py-3.5 rounded-sm text-base font-medium hover:bg-primary-600 transition-all duration-300"
                    >
                      {slide.cta}
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )
        )}
      </AnimatePresence>

      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm z-10"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm z-10"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary-500 w-12'
                : 'bg-white/50 w-8 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
