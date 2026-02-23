'use client';

import { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How do I place an order?",
    answer: "You can browse our menu, select your desired items, and add them to your cart. Then proceed to checkout to complete your order."
  },
  {
    question: "What is the delivery time?",
    answer: "Standard delivery takes 24-48 hours. For custom cakes, please allow 3-5 days for preparation and delivery."
  },
  {
    question: "Do you offer custom cake designs?",
    answer: "Yes! We specialize in custom cakes for all occasions. Contact us with your requirements and our team will work with you to create the perfect cake."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash on delivery, bKash, and all major credit/debit cards."
  },
  {
    question: "Can I cancel or modify my order?",
    answer: "You can cancel or modify your order within 24 hours of placing it. Please contact our customer service for assistance."
  },
  {
    question: "Do you offer catering services?",
    answer: "Yes, we offer catering services for events and parties. Please contact us for more information and pricing."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h1>
            <p className="text-gray-600 text-lg">Find answers to common questions</p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-gray-800">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-4 text-gray-600">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
