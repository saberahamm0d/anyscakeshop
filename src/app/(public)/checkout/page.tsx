'use client';

import { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, MapPin, Truck, Store } from 'lucide-react';
import { useCartStore } from '@/store/cart';

export default function CheckoutPage() {
  const cart = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    area: '',
    city: 'Brahmanbaria',
    deliveryType: 'delivery' as 'delivery' | 'pickup',
    deliveryDate: '',
    deliveryTime: '12:00-14:00',
    paymentMethod: 'cod',
    bkashNumber: '',
    transactionId: '',
    notes: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  
  const subtotal = getSubtotal();
  const deliveryCharge = formData.deliveryType === 'delivery' ? (subtotal > 1500 ? 0 : 150) : 0;
  const total = subtotal + deliveryCharge;
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{11}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Invalid phone number';
    
    if (formData.deliveryType === 'delivery') {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.area.trim()) newErrors.area = 'Area is required';
    }
    
    if (formData.paymentMethod !== 'cod') {
      if (!formData.transactionId.trim()) newErrors.transactionId = 'Transaction ID is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const generateOrderNumber = () => {
    const prefix = 'ACS';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const orderNum = generateOrderNumber();
    setOrderNumber(orderNum);
    setOrderPlaced(true);
    
    const orderData = {
      orderNumber: orderNum,
      customer: formData,
      items: cart,
      subtotal,
      deliveryCharge,
      total,
      createdAt: new Date().toISOString()
    };
    
    console.log('Order placed:', orderData);
  };
  
  if (orderPlaced) {
    return (
      <>
        <Navbar />
        <main className="pt-24 min-h-screen bg-ivory-400">
          <div className="container mx-auto px-4 py-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Placed Successfully!</h1>
              <p className="text-gray-600 mb-2">Thank you for your order.</p>
              <p className="text-gray-600 mb-6">Your order number is:</p>
              <p className="text-2xl font-bold text-primary-500 mb-6">{orderNumber}</p>
              <div className="bg-ivory-400 rounded-xl p-4 mb-6 text-left">
                <p className="text-sm text-gray-600 mb-2">Order Summary:</p>
                <p className="font-medium">Items: {cart.length}</p>
                <p className="font-medium">Total: BDT {total.toLocaleString()}</p>
                {formData.deliveryType === 'delivery' ? (
                  <p className="font-medium">Delivery to: {formData.address}, {formData.area}</p>
                ) : (
                  <p className="font-medium">Pickup from: Any&apos;s Cake Store, Brahmanbaria</p>
                )}
              </div>
              <p className="text-sm text-gray-500 mb-6">
                We will contact you at {formData.phone} to confirm your order.
              </p>
              <a 
                href="/"
                className="inline-block bg-primary-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                Back to Home
              </a>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Checkout</h1>
            <p className="text-gray-600">Complete your order in a few simple steps</p>
          </motion.div>

          {cart.length === 0 ? (
            <div className="max-w-2xl mx-auto text-center py-12 bg-white rounded-2xl shadow-lg">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-600 text-xl mb-6">Your cart is empty</p>
              <a 
                href="/menu" 
                className="inline-block bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Your Order</h2>
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{item.name}</h3>
                          <p className="text-sm text-gray-500">Size: {item.size} | Flavor: {item.flavor}</p>
                          {item.customMessage && (
                            <p className="text-xs text-primary-500">Message: {item.customMessage}</p>
                          )}
                          <p className="text-primary-500 font-bold mt-1">BDT {item.sizePrice.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-400 hover:text-red-600 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Delivery Type</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setFormData({...formData, deliveryType: 'delivery'})}
                      className={`p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                        formData.deliveryType === 'delivery'
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <Truck className={`w-6 h-6 ${formData.deliveryType === 'delivery' ? 'text-primary-500' : 'text-gray-400'}`} />
                      <div className="text-left">
                        <p className="font-medium">Home Delivery</p>
                        <p className="text-xs text-gray-500">BDT 150 (Free over BDT 1500)</p>
                      </div>
                    </button>
                    <button
                      onClick={() => setFormData({...formData, deliveryType: 'pickup'})}
                      className={`p-4 rounded-xl border-2 flex items-center gap-3 transition-all ${
                        formData.deliveryType === 'pickup'
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <Store className={`w-6 h-6 ${formData.deliveryType === 'pickup' ? 'text-primary-500' : 'text-gray-400'}`} />
                      <div className="text-left">
                        <p className="font-medium">Pickup</p>
                        <p className="text-xs text-gray-500">Save delivery charge</p>
                      </div>
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    {formData.deliveryType === 'delivery' ? 'Delivery Information' : 'Pickup Information'}
                  </h2>
                  
                  {formData.deliveryType === 'pickup' ? (
                    <div className="bg-ivory-400 rounded-xl p-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary-500 mt-0.5" />
                        <div>
                          <p className="font-medium">Any&apos;s Cake Store</p>
                          <p className="text-sm text-gray-600">Mukto Bangla Storeping Complex<br/>Jail Road, Brahmanbaria</p>
                          <p className="text-sm text-gray-500 mt-2">Open: 9AM - 8PM</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
                          />
                          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            placeholder="01XXXXXXXXX"
                            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.phone ? 'border-red-500' : 'border-gray-200'}`}
                          />
                          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Email *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Area *</label>
                        <input
                          type="text"
                          value={formData.area}
                          onChange={(e) => setFormData({...formData, area: e.target.value})}
                          placeholder="e.g., Cantonment, Hospital Road"
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.area ? 'border-red-500' : 'border-gray-200'}`}
                        />
                        {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Full Address *</label>
                        <textarea
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          placeholder="House/Road details"
                          rows={2}
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.address ? 'border-red-500' : 'border-gray-200'}`}
                        />
                        {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                      </div>
                    </div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Payment Method</h2>
                  <div className="space-y-3">
                    <label className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'}`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={() => setFormData({...formData, paymentMethod: 'cod'})}
                        className="mr-3"
                      />
                      <span className="font-medium">Cash on Delivery</span>
                    </label>
                    <label className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'bkash' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'}`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={formData.paymentMethod === 'bkash'}
                        onChange={() => setFormData({...formData, paymentMethod: 'bkash'})}
                        className="mr-3"
                      />
                      <span className="font-medium">bKash</span>
                    </label>
                    {formData.paymentMethod === 'bkash' && (
                      <div className="ml-8 p-4 bg-gray-50 rounded-xl space-y-3">
                        <p className="text-sm text-gray-600">Send money to: <strong>018XXXXXXXX</strong></p>
                        <div>
                          <label className="block text-gray-700 text-sm mb-1">Transaction ID *</label>
                          <input
                            type="text"
                            value={formData.transactionId}
                            onChange={(e) => setFormData({...formData, transactionId: e.target.value})}
                            placeholder="Enter bKash transaction ID"
                            className={`w-full px-4 py-2 border rounded-lg ${errors.transactionId ? 'border-red-500' : 'border-gray-200'}`}
                          />
                          {errors.transactionId && <p className="text-red-500 text-xs mt-1">{errors.transactionId}</p>}
                        </div>
                      </div>
                    )}
                    <label className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'nagad' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'}`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={formData.paymentMethod === 'nagad'}
                        onChange={() => setFormData({...formData, paymentMethod: 'nagad'})}
                        className="mr-3"
                      />
                      <span className="font-medium">Nagad</span>
                    </label>
                    {formData.paymentMethod === 'nagad' && (
                      <div className="ml-8 p-4 bg-gray-50 rounded-xl space-y-3">
                        <p className="text-sm text-gray-600">Send money to: <strong>018XXXXXXXX</strong></p>
                        <div>
                          <label className="block text-gray-700 text-sm mb-1">Transaction ID *</label>
                          <input
                            type="text"
                            value={formData.transactionId}
                            onChange={(e) => setFormData({...formData, transactionId: e.target.value})}
                            placeholder="Enter Nagad transaction ID"
                            className={`w-full px-4 py-2 border rounded-lg ${errors.transactionId ? 'border-red-500' : 'border-gray-200'}`}
                          />
                          {errors.transactionId && <p className="text-red-500 text-xs mt-1">{errors.transactionId}</p>}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-28"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
                <div className="space-y-3 border-b pb-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cart.length} items)</span>
                    <span className="font-medium">BDT {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Charge</span>
                    <span className="font-medium">{deliveryCharge === 0 ? 'FREE' : `BDT ${deliveryCharge.toLocaleString()}`}</span>
                  </div>
                </div>
                <div className="flex justify-between text-xl font-bold mb-6">
                  <span>Total</span>
                  <span className="text-primary-500">BDT {total.toLocaleString()}</span>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-primary-500 text-white py-4 rounded-xl font-medium hover:bg-primary-600 transition-colors"
                >
                  Place Order
                </button>
              </motion.div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
