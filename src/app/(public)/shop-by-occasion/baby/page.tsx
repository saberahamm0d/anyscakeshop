'use client';

import { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';

const products = [
  { id: '1', name: 'Baby Bootie Cake', price: 1800, image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400' },
  { id: '2', name: 'Stork Delivery Cake', price: 2000, image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400' },
  { id: '3', name: 'Pastel Pink Cake', price: 2200, image: 'https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=400' },
  { id: '4', name: 'Blue Bundle Cake', price: 2100, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400' },
];

export default function BabyPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Baby Collection</h1>
            <p className="text-gray-600 text-lg">Sweet treats for the new arrival</p>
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
