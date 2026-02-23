'use client';

import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';

export default function PartnersPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Partners</h1>
            <p className="text-gray-600 text-lg">Working with the best to serve you better</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <section className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Become a Partner</h2>
              <p className="text-gray-600 mb-6">
                We're always looking for new partnerships to enhance our offerings. 
                If you're interested in working with us, we'd love to hear from you.
              </p>
              <ul className="space-y-3 text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                  Event planners and venues
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                  Catering services
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                  Corporate clients
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                  Food suppliers
                </li>
              </ul>
              <a 
                href="/contact" 
                className="inline-block bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                Contact Us
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
