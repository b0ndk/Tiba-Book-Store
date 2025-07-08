"use client";

import { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { setCartContextRef } from './AuthContext';
import { db } from '../firebase/firebase';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const lastToastTimeRef = useRef(0);
  const isProcessingRef = useRef(false);
  const { user, loading: authLoading, openLoginModal } = useAuth();

  // حساب cartCount باستخدام useMemo
  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Load cart from Firestore or localStorage when user changes and auth is not loading
  useEffect(() => {
    if (authLoading) return;
    const fetchCart = async () => {
      if (user) {
        localStorage.setItem('lastUserId', user.uid);
        // حاول تحميل السلة من localStorage أولاً
        const backupCart = localStorage.getItem(`cart_backup_${user.uid}`);
        if (backupCart) {
          try {
            const parsedCart = JSON.parse(backupCart);
            if (parsedCart && parsedCart.length > 0) {
              setCartItems(parsedCart);
              setIsInitialized(true);
              // تحميل من Firestore في الخلفية للتأكد من التحديثات
              await loadCartFromFirestore();
              return;
            }
          } catch (error) {
            console.error("خطأ في قراءة السلة من localStorage:", error);
          }
        }
        // إذا لم توجد سلة في localStorage، تحميل من Firestore
        await loadCartFromFirestore();
      } else {
        // حفظ السلة الحالية قبل تفريغها (إذا كان هناك مستخدم سابق)
        if (cartItems.length > 0 && isInitialized) {
          const lastUserId = localStorage.getItem('lastUserId');
          if (lastUserId) {
            localStorage.setItem(`cart_backup_${lastUserId}`, JSON.stringify(cartItems));
          }
        }
        setCartItems([]);
        setIsInitialized(true);
      }
    };
    fetchCart();
    // eslint-disable-next-line
  }, [user, authLoading]);

  // Save cart to Firestore whenever it changes (only if user is logged in and initialized)
  useEffect(() => {
    if (user && isInitialized && cartItems.length >= 0) {
      console.log("تحديث السلة، جاري الحفظ:", cartItems);
      saveCartToFirestore();
    }
  }, [cartItems, user, isInitialized]);

  // Save cart before user logout (when user becomes null)
  useEffect(() => {
    if (!user && isInitialized) {
      const lastUserId = localStorage.getItem('lastUserId');
      if (lastUserId) {
        // محاولة حفظ السلة للمستخدم السابق
        const backupCart = localStorage.getItem(`cart_backup_${lastUserId}`);
        if (backupCart) {
          try {
            const cartData = JSON.parse(backupCart);
            const userDoc = doc(db, "users", lastUserId);
            setDoc(userDoc, {
              cart: cartData,
              lastCartUpdate: new Date()
            }, { merge: true }).then(() => {
              console.log("تم حفظ السلة للمستخدم السابق:", lastUserId);
            }).catch((error) => {
              console.error("خطأ في حفظ السلة للمستخدم السابق:", error);
            });
          } catch (error) {
            console.error("خطأ في معالجة السلة المحفوظة:", error);
          }
        }
      }
    }
  }, [user, isInitialized]);

  // Save cart before page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (user && cartItems.length > 0) {
        console.log("حفظ السلة قبل إغلاق الصفحة");
        // استخدام localStorage كنسخة احتياطية
        localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(cartItems));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [user, cartItems]);

  // Save cart before user logout
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && user && cartItems.length > 0) {
        console.log("حفظ السلة قبل إخفاء الصفحة");
        localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(cartItems));
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [user, cartItems]);

  // Save cart when user is about to logout
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (user && cartItems.length > 0) {
        console.log("حفظ السلة قبل تسجيل الخروج");
        saveCartToFirestore();
        localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(cartItems));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [user, cartItems]);

  // Save cart when user logs out
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'logout' && user && cartItems.length > 0) {
        console.log("حفظ السلة عند تسجيل الخروج");
        saveCartBeforeLogoutSync();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [user, cartItems]);

  // Save cart when user logs out (local event)
  useEffect(() => {
    const handleLogout = () => {
      if (user && cartItems.length > 0) {
        console.log("حفظ السلة عند تسجيل الخروج (محلي)");
        saveCartBeforeLogoutSync();
      }
    };

    window.addEventListener('logout', handleLogout);
    return () => window.removeEventListener('logout', handleLogout);
  }, [user, cartItems]);

  // Save cart when user logs out (beforeunload)
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (user && cartItems.length > 0) {
        console.log("حفظ السلة قبل إغلاق الصفحة");
        saveCartBeforeLogoutSync();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [user, cartItems]);

  const loadCartFromFirestore = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const userDoc = doc(db, "users", user.uid);
      const userData = await getDoc(userDoc);
      
      console.log("جاري تحميل السلة للمستخدم:", user.uid);
      console.log("بيانات المستخدم:", userData.data());
      
      if (userData.exists() && userData.data().cart && userData.data().cart.length > 0) {
        const savedCart = userData.data().cart;
        setCartItems(savedCart);
        console.log("تم تحميل السلة من Firestore:", savedCart);
        console.log("عدد الكتب في السلة:", savedCart.length);
        
        // تحديث localStorage بالبيانات من Firestore
        localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(savedCart));
      } else {
        // محاولة استعادة السلة من localStorage كنسخة احتياطية
        const backupCart = localStorage.getItem(`cart_backup_${user.uid}`);
        if (backupCart) {
          try {
            const parsedCart = JSON.parse(backupCart);
            if (parsedCart && parsedCart.length > 0) {
            setCartItems(parsedCart);
            console.log("تم استعادة السلة من localStorage:", parsedCart);
            // حفظ السلة المستعادة في Firestore
            await setDoc(userDoc, {
              cart: parsedCart,
              lastCartUpdate: new Date()
            }, { merge: true });
            console.log("تم حفظ السلة المستعادة في Firestore");
            } else {
              // لا تفريغ السلة إذا كانت موجودة بالفعل في state
              console.log("السلة في localStorage فارغة");
            }
          } catch (error) {
            console.error("خطأ في استعادة السلة من localStorage:", error);
            // لا تفريغ السلة إذا كانت موجودة بالفعل في state
          }
        } else {
          console.log("لا توجد سلة محفوظة للمستخدم");
        }
      }
    } catch (error) {
      console.error("خطأ في تحميل السلة:", error);
      
      // محاولة استعادة السلة من localStorage كنسخة احتياطية
      const backupCart = localStorage.getItem(`cart_backup_${user.uid}`);
      if (backupCart) {
        try {
          const parsedCart = JSON.parse(backupCart);
          setCartItems(parsedCart);
          console.log("تم استعادة السلة من localStorage بعد فشل Firestore:", parsedCart);
        } catch (error) {
          console.error("خطأ في استعادة السلة من localStorage:", error);
          // لا تفريغ السلة إذا كانت موجودة بالفعل في state
        }
      }
      
      toast.error("فشل في تحميل السلة", {
        duration: 2000,
        position: 'top-center',
      });
    } finally {
      setLoading(false);
      setIsInitialized(true);
    }
  };

  const saveCartToFirestore = async () => {
    if (!user || !isInitialized) return;
    
    try {
      const userDoc = doc(db, "users", user.uid);
      console.log("جاري حفظ السلة للمستخدم:", user.uid);
      console.log("البيانات المراد حفظها:", cartItems);
      
      // استخدم setDoc بدلاً من updateDoc لضمان الحفظ
      await setDoc(userDoc, {
        cart: cartItems,
        lastCartUpdate: new Date()
      }, { merge: true }); // merge: true يحافظ على البيانات الموجودة
      console.log("تم حفظ السلة في Firestore بنجاح");
      
      // حفظ نسخة احتياطية في localStorage أيضاً
      localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(cartItems));
      console.log("تم حفظ نسخة احتياطية في localStorage");
    } catch (error) {
      console.error("خطأ في حفظ السلة:", error);
      toast.error("فشل في حفظ السلة", {
        duration: 2000,
        position: 'top-center',
      });
    }
  };

  // دالة خاصة لحفظ السلة قبل تسجيل الخروج
  const saveCartBeforeLogout = async () => {
    if (!user || cartItems.length === 0) return;
    
    try {
      console.log("حفظ السلة قبل تسجيل الخروج:", cartItems);
      await saveCartToFirestore();
      // حفظ نسخة احتياطية في localStorage أيضاً
      localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(cartItems));
      console.log("تم حفظ السلة بنجاح قبل تسجيل الخروج");
    } catch (error) {
      console.error("خطأ في حفظ السلة قبل تسجيل الخروج:", error);
    }
  };

  // دالة خاصة لحفظ السلة عند تسجيل الخروج (مزامنة)
  const saveCartBeforeLogoutSync = () => {
    if (!user || cartItems.length === 0) return;
    
    try {
      console.log("حفظ السلة قبل تسجيل الخروج (مزامن):", cartItems);
      // حفظ نسخة احتياطية في localStorage فوراً
      localStorage.setItem(`cart_backup_${user.uid}`, JSON.stringify(cartItems));
      console.log("تم حفظ السلة في localStorage قبل تسجيل الخروج");
      
      // محاولة حفظ في Firestore أيضاً
      const userDoc = doc(db, "users", user.uid);
      setDoc(userDoc, {
        cart: cartItems,
        lastCartUpdate: new Date()
      }, { merge: true }).then(() => {
        console.log("تم حفظ السلة في Firestore قبل تسجيل الخروج");
      }).catch((error) => {
        console.error("خطأ في حفظ السلة في Firestore قبل تسجيل الخروج:", error);
      });
    } catch (error) {
      console.error("خطأ في حفظ السلة في localStorage قبل تسجيل الخروج:", error);
    }
  };

  const addToCart = useCallback((book) => {
    if (!user) {
      toast.error("يجب تسجيل الدخول أولاً لإضافة الكتب للسلة", {
        duration: 2000,
        position: 'top-center',
        style: {
          background: '#ef4444',
          color: '#fff',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '500',
        },
      });
      // فتح popup تسجيل الدخول
      openLoginModal();
      return;
    }

    const now = Date.now();
    if (now - lastToastTimeRef.current < 1000 || isProcessingRef.current) return;
    
    isProcessingRef.current = true;
    lastToastTimeRef.current = now;
    
    let toastType = null;
    let toastTitle = null;
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === book.id);
      if (existingItem) {
        toastType = 'increase';
        toastTitle = book.title;
        return prev.map(item =>
          item.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toastType = 'add';
        toastTitle = book.title;
        return [...prev, {
          id: book.id,
          title: book.title || "بدون عنوان",
          author: book.author || "غير معروف",
          price: book.price || 0,
          quantity: 1,
          imageUrl: book.imageUrl || "/no-image.jpg",
          genre: book.genre || "غير مصنف"
        }];
      }
    });
    
    setTimeout(() => {
      isProcessingRef.current = false;
    }, 1000);

    // اعرض التوست بعد تحديث السلة وليس داخل setCartItems
    if (toastType === 'increase') {
      toast.success(`تم زيادة كمية "${toastTitle}" في السلة`, {
        duration: 2000,
        position: 'top-center',
        style: {
          background: '#10B981',
          color: '#fff',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '500',
        },
      });
    } else if (toastType === 'add') {
      toast.success(`تم إضافة "${toastTitle}" إلى السلة`, {
        duration: 2000,
        position: 'top-center',
        style: {
          background: '#3B82F6',
          color: '#fff',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '500',
        },
      });
    }
  }, [user]);

  const removeFromCart = (bookId) => {
    if (!user) return;

    const now = Date.now();
    
    let removedTitle = null;
    setCartItems(prev => {
      const itemToRemove = prev.find(item => item.id === bookId);
      if (itemToRemove) {
        removedTitle = itemToRemove.title;
        lastToastTimeRef.current = now;
      }
      return prev.filter(item => item.id !== bookId);
    });

    // اعرض التوست بعد تحديث السلة وليس داخل setCartItems
    if (removedTitle) {
      toast.success(`تم حذف "${removedTitle}" من السلة`, {
        duration: 2000,
        position: 'top-center',
        style: {
          background: '#EF4444',
          color: '#fff',
          borderRadius: '10px',
          fontSize: '14px',
          fontWeight: '500',
        },
      });
    }
  };

  const updateQuantity = (bookId, newQuantity) => {
    if (!user) return;

    if (newQuantity < 1) {
      removeFromCart(bookId);
      return;
    }
    
    const now = Date.now();
    if (now - lastToastTimeRef.current < 1000) return;
    
    setCartItems(prev => {
      const updatedItems = prev.map(item =>
        item.id === bookId
          ? { ...item, quantity: newQuantity }
          : item
      );
      // تم حذف التوست من هنا
      return updatedItems;
    });
  };

  const clearCart = () => {
    if (!user) return;

    const now = Date.now();
    if (now - lastToastTimeRef.current < 1000) return;
    
    setCartItems([]);
    lastToastTimeRef.current = now;
    // اعرض التوست بعد تحديث السلة وليس داخل setCartItems
    toast.success('تم تفريغ السلة بنجاح', {
      duration: 2000,
      position: 'top-center',
      style: {
        background: '#6B7280',
        color: '#fff',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '500',
      },
    });
  };

  const getCartTotal = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const value = {
    cartItems,
    cartCount,
    loading: loading || authLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    saveCartBeforeLogout,
    saveCartBeforeLogoutSync
  };

  // تسجيل مرجع CartContext في AuthContext
  useEffect(() => {
    setCartContextRef(value);
    return () => setCartContextRef(null);
  }, [value]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
} 