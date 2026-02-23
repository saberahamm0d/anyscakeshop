'use client';

import { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cart';
import { ShoppingBag, Search, X, Heart, Star, Plus, Minus, ChevronLeft, ChevronRight } from 'lucide-react';

const flavors = ['Chocolate', 'Vanilla', 'Red Velvet', 'Butterscotch', 'Strawberry', 'Mango', 'Lemon', 'Coffee', 'Blueberry', 'Black Forest', 'White Forest', 'Pineapple', 'Cheesecake'];

const categories = [
  { name: 'All', slug: 'all', icon: '🎂' },
  { name: 'Cakes', slug: 'cakes', icon: '🎂' },
  { name: 'Cupcakes', slug: 'cupcakes', icon: '🧁' },
  { name: 'Mini Cupcakes', slug: 'mini-cupcakes', icon: '🧁' },
  { name: 'Cake Pops', slug: 'cake-pops', icon: '🍭' },
  { name: 'Cakesicles', slug: 'cakesicles', icon: '🍦' },
  { name: 'Cheesecakes', slug: 'cheesecakes', icon: '🍰' },
  { name: 'Brownies', slug: 'brownies', icon: '🍫' },
  { name: 'Cookies', slug: 'cookies', icon: '🍪' },
  { name: 'Loaf Cakes', slug: 'loaf-cakes', icon: '🍞' },
  { name: 'Eclairs', slug: 'eclairs', icon: '🥐' },
  { name: 'Vegan', slug: 'vegan', icon: '🌱' },
  { name: 'Half Cakes', slug: 'half-cakes', icon: '🎂' },
];

const sizeOptions: Record<string, { name: string; price: number }[]> = {
  'cakes': [
    { name: '500g', price: 0 },
    { name: '1kg', price: 1500 },
    { name: '1.5kg', price: 3000 },
    { name: '2kg', price: 4500 },
  ],
  'cupcakes': [
    { name: '6pcs', price: 0 },
    { name: '12pcs', price: 700 },
    { name: '24pcs', price: 1400 },
  ],
  'mini-cupcakes': [
    { name: '12pcs', price: 0 },
    { name: '24pcs', price: 500 },
    { name: '48pcs', price: 1000 },
  ],
  'cake-pops': [
    { name: '6pcs', price: 0 },
    { name: '12pcs', price: 500 },
  ],
  'cakesicles': [
    { name: '4pcs', price: 0 },
    { name: '8pcs', price: 700 },
  ],
  'cheesecakes': [
    { name: 'Regular', price: 0 },
    { name: 'Large', price: 500 },
  ],
  'brownies': [
    { name: '6pcs', price: 0 },
    { name: '12pcs', price: 450 },
  ],
  'cookies': [
    { name: '6pcs', price: 0 },
    { name: '12pcs', price: 350 },
  ],
  'loaf-cakes': [
    { name: '1pc', price: 0 },
    { name: '2pcs', price: 900 },
  ],
  'eclairs': [
    { name: '4pcs', price: 0 },
    { name: '8pcs', price: 600 },
  ],
  'vegan': [
    { name: '500g', price: 0 },
    { name: '1kg', price: 1600 },
    { name: '1.5kg', price: 3200 },
  ],
  'half-cakes': [
    { name: '500g', price: 0 },
    { name: '750g', price: 400 },
  ],
};

const menuItems = [
  // Cakes - 12 items
  { id: '1', name: 'Classic Chocolate Cake', category: 'cakes', price: 3500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: true, size: '1kg', rating: 4.9 },
  { id: '2', name: 'Red Velvet Cake', category: 'cakes', price: 3800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-20-768x1024.jpg', featured: true, size: '1kg', rating: 5.0 },
  { id: '3', name: 'Black Forest Cake', category: 'cakes', price: 3500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-20-768x1024.jpg', featured: true, size: '1kg', rating: 4.8 },
  { id: '4', name: 'White Forest Cake', category: 'cakes', price: 3800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: false, size: '1kg', rating: 4.7 },
  { id: '5', name: 'Butterscotch Cake', category: 'cakes', price: 3200, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/lemon-meringue-1024x1024.jpg', featured: true, size: '1kg', rating: 4.8 },
  { id: '6', name: 'Vanilla Bean Cake', category: 'cakes', price: 3000, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '1kg', rating: 4.9 },
  { id: '7', name: 'Coffee Walnut Cake', category: 'cakes', price: 3800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: false, size: '1kg', rating: 4.7 },
  { id: '8', name: 'Mango Cake', category: 'cakes', price: 3500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/strawberry-2-1024x1024.jpg', featured: true, size: '1kg', rating: 4.9 },
  { id: '9', name: 'Strawberry Cake', category: 'cakes', price: 3500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/strawberry-2-1024x1024.jpg', featured: false, size: '1kg', rating: 4.8 },
  { id: '10', name: 'Lemon Drizzle Cake', category: 'cakes', price: 3200, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/lemon-meringue-1024x1024.jpg', featured: false, size: '1kg', rating: 4.6 },
  { id: '11', name: 'Chocolate Truffle Cake', category: 'cakes', price: 4200, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: true, size: '1kg', rating: 5.0 },
  { id: '12', name: 'Pineapple Cake', category: 'cakes', price: 3000, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '1kg', rating: 4.7 },
  // Cupcakes - 5 items
  { id: '13', name: 'Chocolate Cupcakes (6pcs)', category: 'cupcakes', price: 800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: true, size: '6pcs', rating: 4.9 },
  { id: '14', name: 'Vanilla Cupcakes (6pcs)', category: 'cupcakes', price: 750, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '6pcs', rating: 4.8 },
  { id: '15', name: 'Red Velvet Cupcakes (6pcs)', category: 'cupcakes', price: 900, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-20-768x1024.jpg', featured: true, size: '6pcs', rating: 4.9 },
  { id: '16', name: 'Strawberry Cupcakes (6pcs)', category: 'cupcakes', price: 800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/strawberry-2-1024x1024.jpg', featured: false, size: '6pcs', rating: 4.7 },
  { id: '17', name: 'Blueberry Cupcakes (6pcs)', category: 'cupcakes', price: 850, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '6pcs', rating: 4.8 },
  // Mini Cupcakes - 3 items
  { id: '18', name: 'Chocolate Mini Cupcakes (12pcs)', category: 'mini-cupcakes', price: 600, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: true, size: '12pcs', rating: 4.8 },
  { id: '19', name: 'Vanilla Mini Cupcakes (12pcs)', category: 'mini-cupcakes', price: 550, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '12pcs', rating: 4.7 },
  { id: '20', name: 'Mixed Mini Cupcakes (12pcs)', category: 'mini-cupcakes', price: 650, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '12pcs', rating: 4.6 },
  // Cake Pops - 3 items
  { id: '21', name: 'Chocolate Cake Pops (6pcs)', category: 'cake-pops', price: 600, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: true, size: '6pcs', rating: 4.9 },
  { id: '22', name: 'Vanilla Cake Pops (6pcs)', category: 'cake-pops', price: 550, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '6pcs', rating: 4.7 },
  { id: '23', name: 'Strawberry Cake Pops (6pcs)', category: 'cake-pops', price: 600, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/strawberry-2-1024x1024.jpg', featured: false, size: '6pcs', rating: 4.8 },
  // Cakesicles - 2 items
  { id: '24', name: 'Chocolate Cakesicles (4pcs)', category: 'cakesicles', price: 800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cakesickle-768x1024.jpg', featured: true, size: '4pcs', rating: 4.9 },
  { id: '25', name: 'White Chocolate Cakesicles (4pcs)', category: 'cakesicles', price: 850, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cakesickle-768x1024.jpg', featured: false, size: '4pcs', rating: 4.8 },
  // Cheesecakes - 5 items
  { id: '26', name: 'Strawberry Cheesecake', category: 'cheesecakes', price: 2500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/Mehedi-59-768x1024.jpg', featured: true, size: '1pc', rating: 5.0 },
  { id: '27', name: 'Blueberry Cheesecake', category: 'cheesecakes', price: 2500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/Mehedi-59-768x1024.jpg', featured: true, size: '1pc', rating: 4.9 },
  { id: '28', name: 'New York Cheesecake', category: 'cheesecakes', price: 2800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/Mehedi-59-768x1024.jpg', featured: false, size: '1pc', rating: 4.8 },
  { id: '29', name: 'Chocolate Cheesecake', category: 'cheesecakes', price: 2700, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: true, size: '1pc', rating: 4.9 },
  { id: '30', name: 'Mango Cheesecake', category: 'cheesecakes', price: 2800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/strawberry-2-1024x1024.jpg', featured: false, size: '1pc', rating: 4.7 },
  // Brownies - 3 items
  { id: '31', name: 'Classic Brownies (6pcs)', category: 'brownies', price: 500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: true, size: '6pcs', rating: 4.9 },
  { id: '32', name: 'Fudgy Brownies (6pcs)', category: 'brownies', price: 550, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: false, size: '6pcs', rating: 4.8 },
  { id: '33', name: 'Walnut Brownies (6pcs)', category: 'brownies', price: 600, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: false, size: '6pcs', rating: 4.7 },
  // Cookies - 4 items
  { id: '34', name: 'Chocolate Chip Cookies (6pcs)', category: 'cookies', price: 400, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/macaron-768x1024.jpg', featured: true, size: '6pcs', rating: 4.9 },
  { id: '35', name: 'Oatmeal Cookies (6pcs)', category: 'cookies', price: 350, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/macaron-768x1024.jpg', featured: false, size: '6pcs', rating: 4.6 },
  { id: '36', name: 'Butter Cookies (6pcs)', category: 'cookies', price: 350, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/macaron-768x1024.jpg', featured: false, size: '6pcs', rating: 4.7 },
  { id: '37', name: 'Almond Cookies (6pcs)', category: 'cookies', price: 450, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/macaron-768x1024.jpg', featured: false, size: '6pcs', rating: 4.8 },
  // Loaf Cakes - 3 items
  { id: '38', name: 'Chocolate Loaf Cake', category: 'loaf-cakes', price: 1200, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: true, size: '1pc', rating: 4.8 },
  { id: '39', name: 'Banana Loaf Cake', category: 'loaf-cakes', price: 1000, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/lemon-meringue-1024x1024.jpg', featured: false, size: '1pc', rating: 4.7 },
  { id: '40', name: 'Lemon Loaf Cake', category: 'loaf-cakes', price: 1100, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/lemon-meringue-1024x1024.jpg', featured: false, size: '1pc', rating: 4.6 },
  // Eclairs - 2 items
  { id: '41', name: 'Chocolate Eclairs (4pcs)', category: 'eclairs', price: 700, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: true, size: '4pcs', rating: 4.8 },
  { id: '42', name: 'Vanilla Eclairs (4pcs)', category: 'eclairs', price: 650, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '4pcs', rating: 4.7 },
  // Vegan - 3 items
  { id: '43', name: 'Vegan Chocolate Cake', category: 'vegan', price: 3800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: true, size: '1kg', rating: 4.9 },
  { id: '44', name: 'Vegan Vanilla Cake', category: 'vegan', price: 3500, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '1kg', rating: 4.8 },
  { id: '45', name: 'Vegan Brownies (6pcs)', category: 'vegan', price: 550, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/nutella--1024x1024.jpg', featured: false, size: '6pcs', rating: 4.7 },
  // Half Cakes - 3 items
  { id: '46', name: 'Half Chocolate Cake', category: 'half-cakes', price: 1800, image: 'https://theflouristcakes.com/wp-content/uploads/2024/02/cake-768x1024.jpg', featured: true, size: '500g', rating: 4.8 },
  { id: '47', name: 'Half Vanilla Cake', category: 'half-cakes', price: 1600, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-11-768x1024.jpg', featured: false, size: '500g', rating: 4.7 },
  { id: '48', name: 'Half Red Velvet Cake', category: 'half-cakes', price: 2000, image: 'https://theflouristcakes.com/wp-content/uploads/2024/03/Untitled-design-20-768x1024.jpg', featured: false, size: '500g', rating: 4.9 },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<typeof menuItems[0] | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState('Chocolate');
  const [customMessage, setCustomMessage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const categoryRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);
  
  const maxPrice = Math.max(...menuItems.map(item => item.price));
  
  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);
  
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const checkScroll = () => {
    if (categoryRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoryRef.current) {
      const scrollAmount = 200;
      categoryRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleAddToCart = (item: typeof menuItems[0], size?: string, flavor?: string) => {
    const itemSize = size || selectedSize || item.size;
    const itemFlavor = flavor || selectedFlavor;
    const sizes = sizeOptions[item.category] || [{ name: item.size, price: 0 }];
    const baseSize = sizes.find(s => s.name === itemSize) || sizes[0];
    const sizePrice = item.price + baseSize.price;
    
    addItem({
      id: `${item.id}-${Date.now()}`,
      menuItemId: item.id,
      name: item.name,
      image: item.image,
      size: itemSize,
      sizePrice: sizePrice,
      flavor: itemFlavor,
      quantity: quantity,
      unitPrice: sizePrice,
      customMessage: customMessage || undefined,
    });
    setAddedItem(item.id);
    setTimeout(() => {
      setAddedItem(null);
      setSelectedItem(null);
      setQuantity(1);
      setCustomMessage('');
    }, 1500);
  };

  const handleItemSelect = (item: typeof menuItems[0]) => {
    setSelectedItem(item);
    const sizes = sizeOptions[item.category] || [{ name: item.size, price: 0 }];
    setSelectedSize(sizes[0].name);
    setSelectedFlavor('Chocolate');
    setQuantity(1);
    setCustomMessage('');
  };

  const getCurrentPrice = (item: typeof menuItems[0]) => {
    const sizes = sizeOptions[item.category] || [{ name: item.size, price: 0 }];
    const baseSize = sizes.find(s => s.name === selectedSize) || sizes[0];
    return item.price + baseSize.price;
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-ivory-400 pt-24">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-r from-primary-600 to-primary-500 py-20 mb-0">
          <div className="absolute inset-0 bg-black/30">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80" 
              alt="Menu Background"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: 'Aileron, sans-serif' }}>
                Our Menu
              </h1>
              <p className="text-white/90 text-lg max-w-xl mx-auto">Freshly baked daily with love. Explore our delicious range of cakes and desserts.</p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 -mt-6 pb-16 relative z-10">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search your favorite cake..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-14 py-4 bg-white rounded-2xl shadow-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs - Horizontal Scroll with Arrows */}
          <div className="mb-6 relative">
            {/* Left Arrow */}
            {canScrollLeft && (
              <button
                onClick={() => scrollCategories('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-primary-50 transition-colors hidden md:flex items-center justify-center"
                style={{ marginTop: '-12px' }}
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
            )}
            
            <div 
              ref={categoryRef}
              className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide justify-start md:justify-center px-8"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              onScroll={checkScroll}
            >
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all text-sm flex items-center gap-2 ${
                    activeCategory === cat.slug
                      ? 'bg-primary-500 text-white shadow-lg transform scale-105'
                      : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-500 shadow-sm'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Right Arrow */}
            {canScrollRight && (
              <button
                onClick={() => scrollCategories('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-primary-50 transition-colors hidden md:flex items-center justify-center"
                style={{ marginTop: '-12px' }}
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            )}
          </div>

          {/* Price Range Slider */}
          <div className="bg-white rounded-2xl shadow-md p-5 mb-8">
            <div className="flex justify-between items-center mb-4">
              <p className="text-gray-700 font-medium">Price Range</p>
              <p className="text-primary-500 font-bold">BDT {priceRange[0].toLocaleString()} - BDT {priceRange[1].toLocaleString()}</p>
            </div>
            <div className="relative h-2 bg-gray-200 rounded-full">
              <div 
                className="absolute h-full bg-primary-500 rounded-full"
                style={{
                  left: `${(priceRange[0] / maxPrice) * 100}%`,
                  right: `${100 - (priceRange[1] / maxPrice) * 100}%`
                }}
              />
              <input
                type="range"
                min={0}
                max={maxPrice}
                value={priceRange[0]}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  setPriceRange([Math.min(value, priceRange[1] - 100), priceRange[1]]);
                }}
                className="absolute w-full h-2 opacity-0 cursor-pointer"
              />
              <input
                type="range"
                min={0}
                max={maxPrice}
                value={priceRange[1]}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  setPriceRange([priceRange[0], Math.max(value, priceRange[0] + 100)]);
                }}
                className="absolute w-full h-2 opacity-0 cursor-pointer"
              />
              <div 
                className="absolute w-5 h-5 bg-white border-2 border-primary-500 rounded-full top-1/2 -translate-y-1/2 shadow-md pointer-events-none"
                style={{ left: `calc(${(priceRange[0] / maxPrice) * 100}% - 10px)` }}
              />
              <div 
                className="absolute w-5 h-5 bg-white border-2 border-primary-500 rounded-full top-1/2 -translate-y-1/2 shadow-md pointer-events-none"
                style={{ left: `calc(${(priceRange[1] / maxPrice) * 100}% - 10px)` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>BDT 0</span>
              <span>BDT {maxPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* Results Info */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600 font-medium">
              Showing <span className="text-primary-500 font-bold">{filteredItems.length}</span> items
            </p>
            {(activeCategory !== 'all' || priceRange[0] > 0 || priceRange[1] < maxPrice) && (
              <button 
                onClick={() => {
                  setActiveCategory('all');
                  setPriceRange([0, maxPrice]);
                  setSearchQuery('');
                }}
                className="text-primary-500 text-sm hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.02 }}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                  onClick={() => handleItemSelect(item)}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item.featured && (
                      <span className="absolute top-3 left-3 bg-accent-500 text-white text-xs px-3 py-1 rounded-full font-medium">Popular</span>
                    )}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                    >
                      <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                    </button>
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                      <span className="bg-black/70 text-white text-xs px-3 py-1 rounded-full">{item.size}</span>
                      <div className="flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs font-medium text-gray-700">{item.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-gray-800 mb-1 line-clamp-1">{item.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-primary-500 font-bold text-xl">BDT {item.price.toLocaleString()}</p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(item);
                      }}
                      className={`w-full mt-4 py-2.5 rounded-xl font-medium transition-all text-sm flex items-center justify-center gap-2 ${
                        addedItem === item.id 
                          ? 'bg-green-500 text-white' 
                          : 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-lg'
                      }`}
                    >
                      {addedItem === item.id ? (
                        <>Added! <ShoppingBag className="w-4 h-4" /></>
                      ) : (
                        <>Add to Cart</>
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* No Results */}
          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎂</div>
              <p className="text-gray-500 text-lg">No cakes found matching your search.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setPriceRange([0, maxPrice]);
                }}
                className="mt-4 text-primary-500 hover:underline"
              >
                View all cakes
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-auto">
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                  {selectedItem.featured && (
                    <span className="inline-block bg-accent-500 text-white text-xs px-3 py-1 rounded-full mb-3">Popular</span>
                  )}
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedItem.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(selectedItem.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm">({selectedItem.rating})</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">
                    Delicious {selectedItem.name.toLowerCase()} made with premium ingredients. Perfect for celebrations.
                  </p>
                  
                  {/* Size Selection */}
                  <div className="mb-4">
                    <p className="text-gray-700 font-medium text-sm mb-2">Select Size</p>
                    <div className="flex flex-wrap gap-2">
                      {(sizeOptions[selectedItem.category] || [{ name: selectedItem.size, price: 0 }]).map((size) => (
                        <button
                          key={size.name}
                          onClick={() => setSelectedSize(size.name)}
                          className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                            selectedSize === size.name
                              ? 'border-primary-500 bg-primary-50 text-primary-600'
                              : 'border-gray-200 text-gray-600 hover:border-primary-300'
                          }`}
                        >
                          {size.name} {size.price > 0 && `(+BDT ${size.price.toLocaleString()})`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Flavor Selection */}
                  <div className="mb-4">
                    <p className="text-gray-700 font-medium text-sm mb-2">Select Flavor</p>
                    <div className="flex flex-wrap gap-2">
                      {flavors.slice(0, 8).map((flavor) => (
                        <button
                          key={flavor}
                          onClick={() => setSelectedFlavor(flavor)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                            selectedFlavor === flavor
                              ? 'bg-primary-500 text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-500'
                          }`}
                        >
                          {flavor}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Message */}
                  <div className="mb-4">
                    <p className="text-gray-700 font-medium text-sm mb-2">Custom Message (Optional)</p>
                    <input
                      type="text"
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      placeholder="Happy Birthday!"
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500"
                      maxLength={50}
                    />
                  </div>

                  {/* Quantity */}
                  <div className="mb-4">
                    <p className="text-gray-700 font-medium text-sm mb-2">Quantity</p>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-xl font-bold text-gray-800 w-8 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-gray-500 text-xs">Price per item</p>
                      <p className="text-primary-500 font-bold text-2xl">BDT {getCurrentPrice(selectedItem).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-500 text-xs">Total</p>
                      <p className="text-primary-600 font-bold text-2xl">BDT {(getCurrentPrice(selectedItem) * quantity).toLocaleString()}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleAddToCart(selectedItem)}
                    className={`w-full py-3 rounded-xl font-medium transition-all text-base flex items-center justify-center gap-2 ${
                      addedItem === selectedItem.id 
                        ? 'bg-green-500 text-white' 
                        : 'bg-primary-500 text-white hover:bg-primary-600'
                    }`}
                  >
                    {addedItem === selectedItem.id ? (
                      <>Added to Cart! <ShoppingBag className="w-5 h-5" /></>
                    ) : (
                      <>Add to Cart</>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Footer />
    </>
  );
}
