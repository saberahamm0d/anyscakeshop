'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const categories = [
  {
    name: "Cakes",
    slug: "cakes",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    count: 50,
  },
  {
    name: "Cheesecakes",
    slug: "cheesecakes",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80",
    count: 20,
  },
  {
    name: "Cupcakes",
    slug: "cupcakes",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80",
    count: 30,
  },
  {
    name: "Macarons",
    slug: "macarons",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=600&q=80",
    count: 15,
  },
  {
    name: "Cakesicles",
    slug: "cakesicles",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&q=80",
    count: 10,
  },
  {
    name: "Cookies",
    slug: "cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80",
    count: 25,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function MenuCategories() {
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
            Our Menu
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our delicious range of handcrafted cakes and desserts
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => (
            <motion.div key={category.slug} variants={item}>
              <Link href={`/menu?category=${category.slug}`}>
                <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer card-hover">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{category.name}</h3>
                    <p className="text-gray-200">{category.count}+ Items</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/menu"
            className="inline-block bg-primary-500 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-600 transition-all duration-300 hover:shadow-lg"
          >
            View Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
