'use client';

import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin, Send } from 'lucide-react';

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Menu", href: "/menu" },
  { name: "Contact", href: "/contact" },
  { name: "Shop by Occasion", href: "/shop-by-occasion" },
  { name: "FAQ", href: "/faq" },
  { name: "Partners", href: "/partners" },
];

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Mail, href: "mailto:contact@anyscakeshop.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-primary-500 mb-4" style={{ fontFamily: 'Aileron, sans-serif' }}>
              Anys Cake Shop
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium custom cakes, pastries, and desserts in Dhaka. 
              Handcrafted with love for every special moment.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary-500 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Visit Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Floor 4, HS 14B, RD 68,<br />
                  Gulshan 2, Dhaka
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <div className="text-gray-400 text-sm">
                  <p>+880 1745-100879</p>
                  <p>+880 1316-361063</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <a
                  href="mailto:contact@anyscakeshop.com"
                  className="text-gray-400 hover:text-primary-500 text-sm"
                >
                  contact@anyscakeshop.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Subscribe to get special offers and updates
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 focus:outline-none focus:border-primary-500 text-sm"
              />
              <button
                type="submit"
                className="bg-primary-500 px-4 py-3 hover:bg-primary-600 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Anys Cake Shop. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            *15% VAT charges will be applied
          </p>
        </div>
      </div>
    </footer>
  );
}
