'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, Gift, PartyPopper, Tag, ArrowRight, Check, Users, Cake, Coffee } from 'lucide-react';

const deals = [
  {
    title: "BOGO Monday",
    description: "Buy 1 Get 1 Free on select items. Applicable only for same day delivery",
    color: "from-pink-500 to-rose-600",
    icon: Sparkles,
    badge: "MONDAY",
  },
  {
    title: "20% Wednesday",
    description: "Avail 20% OFF every Wednesday. Order between 11 AM - 3 PM",
    color: "from-orange-500 to-amber-600",
    icon: Tag,
    badge: "WEDNESDAY",
  },
  {
    title: "Weekend Special",
    description: "10% OFF on all 1 KG cakes when ordered during the weekend",
    color: "from-purple-500 to-violet-600",
    icon: Gift,
    badge: "WEEKEND",
  },
  {
    title: "Party Packages",
    description: "Complete party solutions starting from BDT 2,750",
    color: "from-green-500 to-emerald-600",
    icon: PartyPopper,
    badge: "PARTY",
  },
];

const partyPackages = [
  {
    title: "Tiny Treats",
    subtitle: "Perfect for intimate gatherings",
    price: "BDT 2,750",
    serves: "4-6 people",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    items: [
      { icon: Cake, name: "1 Mini Cake" },
      { icon: Cake, name: "5 Cupcakes" },
      { icon: Coffee, name: "5 Cookies" },
    ],
    popular: false,
  },
  {
    title: "Sweet Celebration",
    subtitle: "Ideal for small parties",
    price: "BDT 5,250",
    serves: "10-12 people",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&q=80",
    items: [
      { icon: Cake, name: "1 KG Custom Cake" },
      { icon: Cake, name: "10 Cupcakes" },
      { icon: Coffee, name: "10 Cookies" },
      { icon: Cake, name: "12 Cake Pops" },
    ],
    popular: true,
  },
  {
    title: "Party Blast",
    subtitle: "Perfect for birthday bashes",
    price: "BDT 10,700",
    serves: "20-25 people",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    items: [
      { icon: Cake, name: "2 KG Custom Cake" },
      { icon: Cake, name: "12 Cupcakes" },
      { icon: Coffee, name: "12 Cookies" },
      { icon: Cake, name: "12 Cake Pops" },
      { icon: Coffee, name: "12 Brownies" },
    ],
    popular: false,
  },
  {
    title: "Grand Bash",
    subtitle: "The ultimate party experience",
    price: "BDT 16,000",
    serves: "30-35 people",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&q=80",
    items: [
      { icon: Cake, name: "3 KG Custom Cake" },
      { icon: Cake, name: "20 Cupcakes" },
      { icon: Coffee, name: "20 Cookies" },
      { icon: Cake, name: "20 Cake Pops" },
      { icon: Coffee, name: "15 Brownies" },
      { icon: Cake, name: "10 Cheesecake Cups" },
    ],
    popular: false,
  },
  {
    title: "Custom Package",
    subtitle: "Tailored to your needs",
    price: "Custom",
    serves: "Any size",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
    items: [
      { icon: Users, name: "Choose Your Items" },
      { icon: Cake, name: "Custom Flavors" },
      { icon: Cake, name: "Personalized Design" },
      { icon: Gift, name: "Free Topper" },
    ],
    popular: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function DealsSection() {
  return (
    <section className="py-24 bg-ivory-400">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Aileron, sans-serif' }}
          >
            Sweet Deals & Offers
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Exclusive offers and party packages to make your celebrations sweeter
          </p>
        </motion.div>

        {/* Deals Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20"
        >
          {deals.map((deal, index) => (
            <motion.div key={index} variants={item}>
              <Link href="/contact">
                <div className={`relative overflow-hidden rounded-2xl shadow-lg h-72 bg-gradient-to-br ${deal.color} p-6 text-white group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2`}>
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold mb-4 tracking-wide">
                      {deal.badge}
                    </span>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                      <deal.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{deal.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">{deal.description}</p>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -translate-y-10 translate-x-10" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Party Packages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 
            className="text-3xl md:text-4xl font-bold text-gray-900"
            style={{ fontFamily: 'Aileron, sans-serif' }}
          >
            Party Packages
          </h3>
          <p className="text-gray-600 mt-3 text-lg">Everything you need for the perfect celebration</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {partyPackages.map((pkg, index) => (
            <motion.div
              key={index}
              variants={item}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col ${pkg.popular ? 'ring-2 ring-primary-500' : ''}`}
            >
              {pkg.popular && (
                <div className="bg-primary-500 text-white text-center py-1.5 text-sm font-medium">
                  Most Popular
                </div>
              )}
              <div className="relative h-36 flex-shrink-0">
                <img 
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-white/80 text-xs">{pkg.serves}</p>
                </div>
              </div>
              
              <div className="p-4 flex-1 flex flex-col">
                <h4 className="font-bold text-gray-800 text-lg">{pkg.title}</h4>
                <p className="text-gray-500 text-xs mb-3">{pkg.subtitle}</p>
                
                <div className="space-y-2 mb-4 flex-1">
                  {pkg.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <item.icon className="w-4 h-4 text-primary-500" />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-auto">
                  <p className="text-2xl font-bold text-primary-500 mb-3">{pkg.price}</p>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full bg-primary-500 text-white py-2.5 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                  >
                    {pkg.price === "Custom" ? "Customize Now" : "Book Now"}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">Need something special? We customize packages according to your needs!</p>
          <Link 
            href="/contact"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            <Gift className="w-5 h-5" />
            Contact for Custom Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
