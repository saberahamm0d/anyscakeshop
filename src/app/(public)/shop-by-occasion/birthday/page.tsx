'use client';

import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';

const products = [
  { id: '1', name: 'Rainbow Layer Cake', price: 4500, image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600', size: '1kg' },
  { id: '2', name: 'Unicorn Fantasy Cake', price: 5500, image: 'https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=600', size: '1kg' },
  { id: '3', name: 'Chocolate Drip Cake', price: 4200, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', size: '1kg' },
  { id: '4', name: 'Number Cake', price: 5000, image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600', size: '1kg' },
  { id: '5', name: 'Floral Birthday Cake', price: 4800, image: 'https://images.unsplash.com/photo-1530103862676-de3c9a59af38?w=600', size: '1kg' },
  { id: '6', name: 'Unisex Sprinkle Cake', price: 4000, image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600', size: '1kg' },
  { id: '7', name: 'Frozen Theme Cake', price: 5000, image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', size: '1kg' },
  { id: '8', name: 'Superhero Theme Cake', price: 4800, image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600', size: '1kg' },
];

export default function BirthdayPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ivory-400 pt-24">
        <div className="container mx-auto px-4 py-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Aileron, sans-serif' }}>
              Birthday Collection
            </h1>
            <p className="text-gray-600 text-lg">Make birthdays memorable with our special cakes</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">{item.size}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-primary-500 font-bold text-xl">BDT {item.price.toLocaleString()}</p>
                  <button className="w-full mt-3 bg-primary-500 text-white py-2.5 rounded-lg font-medium hover:bg-primary-600 transition-colors text-sm">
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
