'use client';

import { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';

const products = [
  { id: '1', name: 'Christmas Cake', price: 2500, image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=400' },
  { id: '2', name: 'Eid Special Cake', price: 2800, image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400' },
  { id: '3', name: 'New Year Cake', price: 3000, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
  { id: '4', name: 'Festive Cupcakes', price: 1200, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400' },
];

export default function HolidaysPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 min-h-screen bg-ivory-400">
        <div className="container mx-auto px-4 py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Holiday Collection</h1>
            <p className="text-gray-600 text-lg">Festive cakes for every holiday</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-primary-500 font-bold text-2xl">BDT {item.price}</p>
                  <button className="w-full mt-4 bg-primary-500 text-white py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
