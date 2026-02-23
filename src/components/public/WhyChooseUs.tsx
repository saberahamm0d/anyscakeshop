'use client';

import { motion } from 'framer-motion';
import { 
  ChefHat, 
  Leaf, 
  Heart, 
  Sparkles, 
  Package, 
  Gift, 
  MapPin, 
  Truck,
  Star,
  Clock
} from 'lucide-react';

const features = [
  {
    icon: ChefHat,
    title: "Freshly Baked",
    description: "Freshly baked with no added preservatives. We believe the magic of a cake lies in its freshness.",
  },
  {
    icon: Leaf,
    title: "Made from Scratch",
    description: "We don't settle for anything less than extraordinary. Crafting our cakes from scratch using finest ingredients.",
  },
  {
    icon: Heart,
    title: "Premium Ingredients",
    description: "From farm-fresh eggs and local fruits to real butter and sustainably sourced chocolate.",
  },
  {
    icon: Sparkles,
    title: "Fully Customizable",
    description: "Your dream cake is just a crumb's reach away. Sketch it, describe it, and we'll transform it.",
  },
  {
    icon: Package,
    title: "Beautiful Packaging",
    description: "Elegant boxes, ribbons, and tags that complement the cake's theme perfectly.",
  },
  {
    icon: Gift,
    title: "Cake Tasting",
    description: "Exclusive cake tasting experience upon request for bespoke creations.",
  },
  {
    icon: Star,
    title: "Premium Add-ons",
    description: "Flower bouquets, balloons, and personalized acrylic cake toppers.",
  },
  {
    icon: MapPin,
    title: "Easy Pick Up",
    description: "Convenient pick-up at our cozy Gulshan 2 studio.",
  },
  {
    icon: Truck,
    title: "Same Day Delivery",
    description: "Same-day delivery on select products for last-minute celebrations.",
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description: "Fast delivery across Dhaka to ensure your celebration is never delayed.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-ivory-400">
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
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            We're not just bakers – we're cake artists dedicated to making your celebrations unforgettable
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
                <feature.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-500" style={{ fontFamily: 'Aileron, sans-serif' }}>10+</p>
              <p className="text-gray-600 text-sm mt-1">Years Experience</p>
            </div>
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-500" style={{ fontFamily: 'Aileron, sans-serif' }}>5000+</p>
              <p className="text-gray-600 text-sm mt-1">Happy Customers</p>
            </div>
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-500" style={{ fontFamily: 'Aileron, sans-serif' }}>200+</p>
              <p className="text-gray-600 text-sm mt-1">Custom Designs</p>
            </div>
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary-500" style={{ fontFamily: 'Aileron, sans-serif' }}>4.9</p>
              <p className="text-gray-600 text-sm mt-1">Rating</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
