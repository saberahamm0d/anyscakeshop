'use client';

import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';
import { Cake, Heart, Star, Clock, ChefHat, Leaf, Sparkles, Truck, Utensils } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ivory-400 pt-24">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-r from-primary-600 to-primary-500 py-24 mb-12">
          <div className="absolute inset-0 bg-black/30">
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&q=80" 
              alt="Background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Aileron, sans-serif' }}>
                About Any's Cake Shop
              </h1>
              <p className="text-white/90 text-lg">
                Crafting sweet memories since 2015
              </p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 pb-16">
          {/* Intro Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12 text-center"
          >
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              Welcome to <span className="text-primary-500 font-semibold">Any's Cake Shop</span>, where passion meets pastry. 
              We are dedicated to creating mouth-watering cakes and desserts that bring joy to every celebration. 
              From birthdays to weddings, we create edible masterpieces tailored to your vision.
            </p>
          </motion.div>

          {/* Our Story */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Cake className="w-6 h-6 text-primary-500" />
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in <strong>2015</strong>, Any's Cake Shop started as a small home-based bakery with a simple mission: 
                  to create exceptional cakes that make every celebration memorable.
                </p>
                <p>
                  Over the years, we've grown from a home kitchen to one of the most beloved cake shops in Brahmanbaria. 
                  Our commitment to quality ingredients and exceptional craftsmanship has made us a destination for 
                  cake enthusiasts seeking premium custom cakes and pastries.
                </p>
                <p>
                  Every cake we create tells a story - whether it's a birthday milestone, a wedding celebration, 
                  or a simple treat to brighten someone's day. We pour our hearts into every creation, ensuring 
                  each one is a masterpiece that exceeds expectations.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=350&fit=crop" 
                alt="Our Bakery"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1517433670267-30f41c09da7e?w=600&h=300&fit=crop" 
                alt="Fresh Baked Goods"
                className="w-full h-40 object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>

          {/* Our Chef */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1595475207225-428b62bda831?w=500&h=600&fit=crop" 
                  alt="Our Chef"
                  className="w-full max-w-sm mx-auto rounded-2xl shadow-lg"
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <ChefHat className="w-6 h-6 text-primary-500" />
                  Meet Our Founder
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Our founder and head pastry chef, <strong className="text-gray-900">Any</strong>, brings over 
                    <strong> 15 years of experience</strong> in the art of pastry making. Trained in both 
                    traditional and modern techniques, she combines classic flavors with innovative designs 
                    to create truly unique cakes.
                  </p>
                  <p>
                    "For me, baking isn't just about following recipes - it's about creating moments of joy. 
                    Every cake is an opportunity to make someone's celebration even more special," says our founder.
                  </p>
                  <p>
                    With her passion for perfection and attention to detail, Any has transformed Any's Cake Shop 
                    into a renowned destination for premium custom cakes in Brahmanbaria.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Our Process */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Process</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: Sparkles, title: "Consultation", desc: "We discuss your vision, preferences, and requirements" },
                { icon: Utensils, title: "Crafting", desc: "Our experts handcraft your cake with precision" },
                { icon: Heart, title: "Quality Check", desc: "Every detail is inspected for perfection" },
                { icon: Truck, title: "Delivery", desc: "Safe and timely delivery to your doorstep" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-primary-500" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Leaf, title: "Quality First", desc: "We never compromise on ingredients. Only the finest make it to your cake." },
                { icon: Heart, title: "Made with Love", desc: "Every creation is made with passion and attention to detail." },
                { icon: Star, title: "Excellence", desc: "We strive for perfection in every slice we create." },
                { icon: Clock, title: "Timely Delivery", desc: "Your celebration timing matters. We deliver on time, every time." },
              ].map((item, i) => (
                <div key={i} className="text-center p-4">
                  <div className="w-14 h-14 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-primary-500" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose Us</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Fresh Daily", desc: "All our products are baked fresh every morning using premium ingredients." },
                { title: "Fully Customizable", desc: "From flavors to designs, we create cakes tailored to your exact preferences." },
                { title: "Same Day Delivery", desc: "Quick delivery across Brahmanbaria for last-minute celebrations." },
                { title: "Premium Packaging", desc: "Beautiful boxes, ribbons, and tags that complement your cake." },
                { title: "Cake Tasting", desc: "Experience our flavors firsthand with our exclusive tasting service." },
                { title: "Party Packages", desc: "Complete party solutions with cakes, cupcakes, and more." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-500 font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Gallery Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Creations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1530103862676-de3c9a59af38?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1563729768-6af7c46b6eb5?w=400&h=400&fit=crop',
                'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400&h=400&fit=crop',
              ].map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="aspect-square rounded-xl overflow-hidden shadow-lg"
                >
                  <img src={src} alt={`Cake ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 md:p-12 text-white text-center"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-4xl md:text-5xl font-bold mb-2">10+</p>
                <p className="text-white/80">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold mb-2">5000+</p>
                <p className="text-white/80">Happy Customers</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold mb-2">200+</p>
                <p className="text-white/80">Custom Designs</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold mb-2">4.9</p>
                <p className="text-white/80">Rating</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
