"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../../contexts/CartContext';
import { useShipping } from '../../contexts/useShipping';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartItemsCount, clearCart } = useCart();
  const { shippingPrice, loading: shippingLoading } = useShipping();
  const [isLoading, setIsLoading] = useState(false);

  const totalItems = getCartItemsCount();
  const subtotal = getCartTotal();
  const shipping = shippingPrice;
  const total = subtotal + shipping;

  // توليد رسالة واتساب تلقائية بشكل مرتب بدون إيموجي
  const generateWhatsAppMessage = () => {
    if (cartItems.length === 0) return '';
    let msg = 'مرحباً، أود إتمام شراء الكتب التالية:%0A%0A';
    cartItems.forEach((item, idx) => {
      msg += `${idx + 1}- ${item.title}%0A`;
      msg += `الكمية: ${item.quantity}%0A`;
      msg += `السعر: ${item.price} EGP%0A`;
      msg += '--------------------%0A';
    });
    msg += `%0Aالمجموع الفرعي: ${getCartTotal().toFixed(2)} EGP`;
    msg += `%0Aالشحن: ${shippingPrice.toFixed(2)} EGP`;
    msg += `%0Aالمجموع الكلي: ${(getCartTotal() + shippingPrice).toFixed(2)} EGP`;
    msg += `%0A%0Aالرجاء التواصل لإتمام الطلب. شكراً لكم!`;
    return msg;
  };

  const whatsappNumber = '201091848808';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${generateWhatsAppMessage()}`;

  const handleCheckout = async () => {
    setIsLoading(true);
    // Simulate checkout process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    // Here you would typically redirect to payment page
    setTimeout(() => {
      toast.success('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً', {
        duration: 3000,
        position: 'top-center',
        style: {
          background: '#10B981',
          color: '#fff',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '500',
        },
      });
    }, 0);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50, rotateY: -15 },
    visible: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }
    },
    exit: {
      opacity: 0,
      x: 100,
      rotateY: 15,
      transition: { duration: 0.3 }
    }
  };

  const cardVariants = {
    hover: {
      y: -10,
      rotateY: 5,
      scale: 1.02,
      transition: {
        duration: 0.3,
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ShoppingBag className="w-8 h-8 text-indigo-600" />
            </motion.div>
            <h1 className="text-4xl font-bold text-gray-800">سلة المشتريات</h1>
          </div>
          <p className="text-gray-600 text-lg">تحقق من مشترياتك وأكمل عملية الشراء</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="sticky top-8"
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <CreditCard className="w-6 h-6 text-indigo-600" />
                  ملخص الطلب
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">عدد الكتب:</span>
                    <span className="font-semibold text-gray-800">{totalItems}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">المجموع الفرعي:</span>
                    <span className="font-semibold text-gray-800"><span dir="ltr" style={{display:'inline-block'}}>{subtotal.toFixed(2)} EGP</span></span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">الشحن:</span>
                    <span className="font-semibold text-gray-800">
                      {shippingLoading ? (
                        <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <span dir="ltr" style={{display:'inline-block'}}>{shipping.toFixed(2)} EGP</span>
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg px-3">
                    <span className="text-lg font-bold text-gray-800">المجموع الكلي:</span>
                    <span className="text-2xl font-bold text-indigo-600"><span dir="ltr" style={{display:'inline-block'}}>{total.toFixed(2)} EGP</span></span>
                  </div>
                </div>

                <a
                  href={cartItems.length === 0 ? undefined : whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-lg transition-all duration-300
                    ${cartItems.length === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}
                  style={{ pointerEvents: cartItems.length === 0 ? 'none' : 'auto' }}
                >
                  <MessageCircle className="w-5 h-5" />
                  إتمام الشراء عبر واتساب
                </a>

                <div className="mt-4 space-y-3">
                  <div className="text-center">
                    <Link
                      href="/books"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-lg hover:from-indigo-600 hover:to-indigo-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      العودة للتسوق
                    </Link>
                  </div>
                  
                  {cartItems.length > 0 && (
                    <div className="text-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          toast(
                            (t) => (
                              <div className="flex flex-col space-y-2 text-right">
                                <span>هل أنت متأكد أنك تريد تفريغ السلة؟</span>
                                <div className="flex justify-end space-x-2">
                                  <button
                                    onClick={() => {
                                      toast.dismiss(t.id);
                                      clearCart();
                                      toast.success("✅ تم تفريغ السلة");
                                    }}
                                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 cursor-pointer"
                                  >
                                    تأكيد
                                  </button>
                                  <button
                                    onClick={() => toast.dismiss(t.id)}
                                    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 cursor-pointer"
                                  >
                                    إلغاء
                                  </button>
                                </div>
                              </div>
                            ),
                            {
                              duration: Infinity,
                              position: "top-center",
                              style: { minWidth: "250px" },
                            }
                          );
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                        تفريغ السلة
                      </motion.button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Cart Items */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <AnimatePresence>
                {cartItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                      <ShoppingBag className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-600 mb-4">السلة فارغة</h3>
                    <p className="text-gray-500 mb-8">لم تقم بإضافة أي كتب إلى السلة بعد</p>
                    <Link
                      href="/books"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors duration-300 font-semibold"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      تصفح الكتب
                    </Link>
                  </motion.div>
                ) : (
                  cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      exit="exit"
                      className="group"
                    >
                      <motion.div
                        variants={cardVariants}
                        whileHover="hover"
                        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                      >
                        <div className="flex flex-col md:flex-row">
                          {/* Book Image */}
                          <div className="md:w-48 h-48 md:h-auto relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 z-10" />
                            <Image
                              src={item.imageUrl}
                              alt={item.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 192px"
                            />
                            <div className="absolute top-3 right-3 z-20">
                              <span className="px-2 py-1 bg-indigo-600 text-white text-xs rounded-full font-medium">
                                {item.genre}
                              </span>
                            </div>
                          </div>

                          {/* Book Details */}
                          <div className="flex-1 p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                                  {item.title}
                                </h3>
                                <p className="text-gray-600 mb-2">المؤلف: {item.author}</p>
                                <div className="flex items-center gap-4">
                                  <span className="text-2xl font-bold text-indigo-600">
                                    <span dir="ltr" style={{display:'inline-block'}}>{item.price} EGP</span>
                                  </span>
                                  <span className="text-sm text-gray-500">
                                    لكل كتاب
                                  </span>
                                </div>
                              </div>

                              {/* Remove Button */}
                              <motion.button
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200 cursor-pointer"
                              >
                                <Trash2 className="w-5 h-5" />
                              </motion.button>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-gray-700 font-medium">الكمية:</span>
                                <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
                                  <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-100 transition-colors cursor-pointer"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </motion.button>
                                  <span className="w-12 text-center font-semibold text-gray-800">
                                    {item.quantity}
                                  </span>
                                  <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center bg-white rounded-md shadow-sm hover:bg-gray-100 transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </motion.button>
                                </div>
                              </div>

                              <div className="text-right">
                                <span className="text-sm text-gray-500">المجموع:</span>
                                <div className="text-xl font-bold text-indigo-600">
                                 <span dir="ltr" style={{display:'inline-block'}}>{(item.price * item.quantity).toFixed(2)} EGP</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
} 