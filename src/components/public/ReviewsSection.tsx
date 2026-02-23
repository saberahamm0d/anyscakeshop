'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const reviews = [
  {
    name: "Sarah Ahmed",
    rating: 5,
    comment: "Absolutely stunning cake! The design exceeded my expectations. Highly recommended!",
    date: "January 2026",
  },
  {
    name: "Mahmud Hasan",
    rating: 5,
    comment: "Best cake shop in Dhaka! The flavors are amazing and presentation is top notch.",
    date: "January 2026",
  },
  {
    name: "Fatema Khan",
    rating: 5,
    comment: "Ordered a custom birthday cake for my daughter. She absolutely loved it!",
    date: "December 2025",
  },
  {
    name: "Ahmed Ali",
    rating: 5,
    comment: "Professional service and delicious cakes. Will definitely order again!",
    date: "December 2025",
  },
  {
    name: "Nusrat Jahan",
    rating: 5,
    comment: "The best decision I made for my wedding cake. Everyone loved it!",
    date: "November 2025",
  },
];

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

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
            Reviews
          </h2>
          <p className="text-gray-600 text-lg">
            Hear What Our Clients Have to Say
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
            >
              <Quote className="w-12 h-12 text-primary-300 mx-auto mb-6" />
              
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < reviews[currentIndex].rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>

              <p className="text-xl text-gray-700 mb-6 italic">
                &ldquo;{reviews[currentIndex].comment}&rdquo;
              </p>

              <div>
                <h4 className="font-bold text-gray-800 text-lg">
                  {reviews[currentIndex].name}
                </h4>
                <p className="text-gray-500">{reviews[currentIndex].date}</p>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white shadow-md hover:bg-primary-500 hover:text-white flex items-center justify-center transition-colors"
            >
              ←
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-primary-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white shadow-md hover:bg-primary-500 hover:text-white flex items-center justify-center transition-colors"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
