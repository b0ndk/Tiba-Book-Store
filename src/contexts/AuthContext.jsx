"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

// إضافة متغير عام لحفظ مرجع CartContext
let cartContextRef = null;

// دالة لتسجيل مرجع CartContext
export const setCartContextRef = (ref) => {
  cartContextRef = ref;
};

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [signupModalOpen, setSignupModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            setUser({ uid: currentUser.uid, ...userDoc.data() });
          } else {
            setUser({ uid: currentUser.uid });
          }
        } catch (error) {
          console.error("خطأ أثناء جلب بيانات المستخدم:", error);
          setUser({ uid: currentUser.uid });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      // جلب بيانات المستخدم المحدثة
      try {
        const userDoc = await getDoc(doc(db, "users", result.user.uid));
        if (userDoc.exists()) {
          setUser({ uid: result.user.uid, ...userDoc.data() });
        } else {
          setUser({ uid: result.user.uid });
        }
      } catch (error) {
        console.error("خطأ أثناء جلب بيانات المستخدم بعد تسجيل الدخول:", error);
        setUser({ uid: result.user.uid });
      }
      return { success: true, user: result.user };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, userData) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", result.user.uid), {
        ...userData,
        createdAt: new Date(),
      });
      return { success: true, user: result.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      
      // حفظ السلة قبل تسجيل الخروج
      if (user && cartContextRef) {
        try {
          // استدعاء دالة حفظ السلة من CartContext
          cartContextRef.saveCartBeforeLogoutSync();
          console.log("تم حفظ السلة قبل تسجيل الخروج");
        } catch (error) {
          console.error("خطأ في حفظ السلة قبل تسجيل الخروج:", error);
        }
      }
      
      await signOut(auth);
      setUser(null);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const openLoginModal = () => setLoginModalOpen(true);
  const closeLoginModal = () => setLoginModalOpen(false);
  const openSignupModal = () => setSignupModalOpen(true);
  const closeSignupModal = () => setSignupModalOpen(false);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    loginModalOpen,
    signupModalOpen,
    openLoginModal,
    closeLoginModal,
    openSignupModal,
    closeSignupModal,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
} 