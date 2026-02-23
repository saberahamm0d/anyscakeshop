'use client';

import Link from 'next/link';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';

const occasions = [
  { 
    name: 'Birthday', 
    slug: 'birthday', 
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600',
    description: 'Make birthdays memorable with our cakes'
  },
  { 
    name: 'Wedding', 
    slug: 'weddings', 
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600',
    description: 'Elegant wedding cakes for your special day'
  },
  { 
    name: 'Anniversary', 
    slug: 'anniversary', 
    image: 'https://images.unsplash.com/photo-1530103862676-de3c9a59af38?w=600',
    description: 'Celebrate love with delicious cakes'
  },
  { 
    name: 'Baby', 
    slug: 'baby', 
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
    description: 'Sweet treats for the new arrival'
  },
  { 
    name: 'Kids', 
    slug: 'kids', 
    image: 'https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=600',
    description: 'Fun and colorful treats for kids'
  },
  { 
    name: 'Holidays', 
    slug: 'holidays', 
    image: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=600',
    description: 'Festive cakes for every holiday'
  },
  { 
    name: 'Events', 
    slug: 'events', 
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600',
    description: 'Perfect cakes for all your events'
  },
  { 
    name: 'Halloween', 
    slug: 'halloween', 
    image: 'https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=600',
    description: 'Spooky treats for your Halloween celebration'
  },
];

export default function ShopByOccasionPage() {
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
              Shop by Occasion
            </h1>
            <p className="text-gray-600 text-lg">Find the perfect cake for every celebration</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {occasions.map((occasion, index) => (
              <motion.div
                key={occasion.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/shop-by-occasion/${occasion.slug}`}>
                  <div className="bg-white shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={occasion.image} 
                        alt={occasion.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{occasion.name}</h3>
                      <p className="text-gray-600 text-sm">{occasion.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
