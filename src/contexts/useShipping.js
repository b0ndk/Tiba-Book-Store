"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export function useShipping() {
  const [shippingPrice, setShippingPrice] = useState(15.00);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShippingPrice = async () => {
      try {
        const settingsDoc = await getDoc(doc(db, "settings", "shipping"));
        if (settingsDoc.exists()) {
          setShippingPrice(settingsDoc.data().price || 15.00);
        }
      } catch (error) {
        console.error("خطأ في جلب سعر الشحن:", error);
        // استخدام القيمة الافتراضية في حالة الخطأ
        setShippingPrice(15.00);
      } finally {
        setLoading(false);
      }
    };

    fetchShippingPrice();
  }, []);

  return { shippingPrice, loading };
} 