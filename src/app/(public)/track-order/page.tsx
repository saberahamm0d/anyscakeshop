'use client';

import { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { motion } from 'framer-motion';
import { Search, Package, Truck, CheckCircle, Clock, XCircle, Phone, MapPin } from 'lucide-react';

const orderStatuses = [
  { key: 'pending', label: 'Order Placed', icon: Clock, description: 'Your order has been received' },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle, description: 'Order confirmed by shop' },
  { key: 'preparing', label: 'Preparing', icon: Package, description: 'Our bakers are making your cake' },
  { key: 'ready', label: 'Ready', icon: CheckCircle, description: 'Order is ready for delivery/pickup' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: Truck, description: 'On the way to you' },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle, description: 'Order delivered successfully' },
];

interface MockOrder {
  orderNumber: string;
  status: string;
  customerName: string;
  phone: string;
  items: { name: string; quantity: number; size: string; flavor: string }[];
  total: number;
  deliveryType: 'delivery' | 'pickup';
  deliveryAddress?: string;
  paymentMethod: string;
  createdAt: string;
}

export default function TrackOrderPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [phone, setPhone] = useState('');
  const [order, setOrder] = useState<MockOrder | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    const mockOrders: MockOrder[] = [
      {
        orderNumber: 'ACS-XXXXX-XXXX',
        status: 'preparing',
        customerName: 'John Doe',
        phone: '01812345678',
        items: [
          { name: 'Chocolate Cake', quantity: 1, size: '1kg', flavor: 'Chocolate' },
          { name: 'Cupcakes (6pcs)', quantity: 2, size: '6pcs', flavor: 'Vanilla' },
        ],
        total: 5100,
        deliveryType: 'delivery',
        deliveryAddress: 'House 123, Road 4, Brahmanbaria',
        paymentMethod: 'Cash on Delivery',
        createdAt: new Date().toISOString(),
      },
    ];

    const found = mockOrders.find(
      (o) => o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) || o.phone === phone
    );

    if (found) {
      setOrder(found);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  const getCurrentStepIndex = () => {
    if (!order) return 0;
    const index = orderStatuses.findIndex((s) => s.key === order.status);
    return index >= 0 ? index : 0;
  };

  const currentStep = getCurrentStepIndex();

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
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Track Your Order</h1>
            <p className="text-gray-600">Enter your order number or phone to track your order</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter order number (e.g., ACS-XXXXX-XXXX)"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  className="bg-primary-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  Track
                </button>
              </div>
            </div>

            {notFound && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center"
              >
                <XCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-red-600 mb-2">Order Not Found</h3>
                <p className="text-gray-600">Please check your order number or phone number and try again.</p>
              </motion.div>
            )}

            {order && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800">Order #{order.orderNumber}</h2>
                      <p className="text-gray-500">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="px-4 py-2 bg-primary-50 text-primary-600 rounded-full font-medium">
                      {orderStatuses.find((s) => s.key === order.status)?.label}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 hidden sm:block">
                      <div 
                        className="h-full bg-primary-500 transition-all duration-500"
                        style={{ width: `${(currentStep / (orderStatuses.length - 1)) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between relative">
                      {orderStatuses.map((status, index) => {
                        const Icon = status.icon;
                        const isCompleted = index <= currentStep;
                        const isCurrent = index === currentStep;
                        
                        return (
                          <div key={status.key} className="flex flex-col items-center">
                            <div 
                              className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 z-10 transition-all ${
                                isCompleted 
                                  ? 'bg-primary-500 text-white' 
                                  : 'bg-gray-200 text-gray-400'
                              } ${isCurrent ? 'ring-4 ring-primary-200' : ''}`}
                            >
                              <Icon className="w-8 h-8" />
                            </div>
                            <p className={`text-xs font-medium text-center ${isCompleted ? 'text-primary-600' : 'text-gray-400'}`}>
                              {status.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Order Details</h3>
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.size} | {item.flavor}</p>
                          </div>
                          <p className="font-medium">x{item.quantity}</p>
                        </div>
                      ))}
                      <div className="pt-2 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-primary-500">BDT {order.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Delivery Info</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
                          {order.deliveryType === 'delivery' ? (
                            <Truck className="w-5 h-5 text-primary-500" />
                          ) : (
                            <MapPin className="w-5 h-5 text-primary-500" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{order.deliveryType === 'delivery' ? 'Home Delivery' : 'Pickup'}</p>
                          {order.deliveryType === 'delivery' && order.deliveryAddress && (
                            <p className="text-sm text-gray-500">{order.deliveryAddress}</p>
                          )}
                          {order.deliveryType === 'pickup' && (
                            <p className="text-sm text-gray-500">Any&apos;s Cake Shop, Mukto Bangla Shopping Complex, Jail Road, Brahmanbaria</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center flex-shrink-0">
                          <Phone className="w-5 h-5 text-primary-500" />
                        </div>
                        <div>
                          <p className="font-medium">{order.customerName}</p>
                          <p className="text-sm text-gray-500">{order.phone}</p>
                        </div>
                      </div>
                      <div className="pt-2 border-t">
                        <p className="text-sm text-gray-500">Payment: <span className="font-medium text-gray-700">{order.paymentMethod}</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
