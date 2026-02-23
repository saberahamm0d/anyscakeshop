'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Heart } from 'lucide-react';
import { useRef } from 'react';
import Link from 'next/link';

const flavors = [
  { name: "Classic Chocolate", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80", tag: "Bestseller" },
  { name: "Red Velvet", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&q=80", tag: "Popular" },
  { name: "Black Forest", image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&q=80", tag: "Classic" },
  { name: "Butterscotch", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&q=80", tag: "Favorite" },
  { name: "Vanilla Bean", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80", tag: "Classic" },
  { name: "Strawberry Cream", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80", tag: "Seasonal" },
  { name: "Mango Delight", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80", tag: "Seasonal" },
  { name: "Lemon Zest", image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?w=400&q=80", tag: "Refreshing" },
  { name: "Coffee Walnut", image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400&q=80", tag: "Premium" },
  { name: "Oreo Crunch", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&q=80", tag: "Favorite" },
  { name: "White Forest", image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400&q=80", tag: "Elegant" },
  { name: "Pineapple", image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=400&q=80", tag: "Tropical" },
  { name: "Chocolate Truffle", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&q=80", tag: "Premium" },
  { name: "Dark Chocolate", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80", tag: "Rich" },
  { name: "Blueberry", image: "https://images.unsplash.com/photo-1494633114676-2c5c6b8cd62f?w=400&q=80", tag: "Fruity" },
  { name: "Rasmalai", image: "https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=400&q=80", tag: "Fusion" },
  { name: "Kulfi", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80", tag: "Traditional" },
  { name: "Tiramisu", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80", tag: "Italian" },
];

export default function FlavorChart() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      const newPosition = direction === 'left' 
        ? scrollRef.current.scrollLeft - scrollAmount 
        : scrollRef.current.scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="flavors" className="py-24 bg-ivory-400">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Aileron, sans-serif' }}
          >
            Our Signature Flavors
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Handcrafted with love using the finest ingredients
          </p>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full bg-white shadow-md hover:bg-primary-500 hover:text-white flex items-center justify-center transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full bg-white shadow-md hover:bg-primary-500 hover:text-white flex items-center justify-center transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Flavor Cards */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-6 scrollbar-hide px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {flavors.map((flavor, index) => (
            <motion.div
              key={flavor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex-shrink-0 w-56 group cursor-pointer"
            >
              <div className="relative h-64 rounded-2xl overflow-hidden mb-4 shadow-lg">
                <img
                  src={flavor.image}
                  alt={flavor.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-primary-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                  {flavor.tag}
                </span>
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-primary-500" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg">{flavor.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          <Link 
            href="/menu"
            className="bg-primary-500 text-white px-10 py-4 rounded-lg font-medium hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Explore All Flavors
          </Link>
          <button className="bg-white text-gray-800 px-10 py-4 rounded-lg font-medium hover:bg-gray-50 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
}
