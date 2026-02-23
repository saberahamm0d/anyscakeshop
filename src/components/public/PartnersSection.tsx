'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const partners = [
  { name: "Aarong", logo: "/images/partner-1.png" },
  { name: "Eastern Bank", logo: "/images/partner-2.png" },
  { name: "Optimizely", logo: "/images/partner-3.png" },
  { name: "La Mode", logo: "/images/partner-4.png" },
];

export default function PartnersSection() {
  return (
    <section className="py-20 bg-ivory-400">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Partners
          </h2>
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 mb-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-40 h-24 bg-gray-100 rounded-lg flex items-center justify-center grayscale hover:grayscale-0 transition-all"
            >
              <span className="text-gray-500 font-medium">{partner.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Corporate Partnership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-gradient-to-r from-primary-500 to-pink-500 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6">
            Corporate Partnership
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-left mb-8">
            <div className="flex items-start gap-2">
              <span className="text-2xl">✓</span>
              <p>Subscribe and let your employees enjoy premium discounts</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">✓</span>
              <p>Create a signature cake for your company</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">✓</span>
              <p>Have your logo on cupcakes, cookies and more</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">✓</span>
              <p>Send to your top tier clients</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">✓</span>
              <p>Enjoy premium desserts at all company functions</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-2xl">✓</span>
              <p>Let us handle your employee birthdays</p>
            </div>
          </div>
          <Link
            href="/partners"
            className="inline-block bg-white text-primary-500 px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
          >
            Subscribe
          </Link>
        </motion.div>

        {/* Grow Your Business */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Grow Your Business
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Are you a School, Event Planner, or Venue? Partner with us for all your dessert needs.
          </p>
          <Link
            href="/partners"
            className="inline-block border-2 border-primary-500 text-primary-500 px-8 py-3 rounded-full font-medium hover:bg-primary-500 hover:text-white transition-colors"
          >
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
