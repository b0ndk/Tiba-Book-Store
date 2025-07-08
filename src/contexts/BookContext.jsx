"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

// 1️⃣ إنشاء السياق
const BookContext = createContext();

// 2️⃣ كمّبوننت المزود
export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3️⃣ جلب الكتب من Firebase عند تحميل الصفحة
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const snapshot = await getDocs(collection(db, "books"));
        const booksData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBooks(booksData);
      } catch (err) {
        setError("حدث خطأ أثناء جلب البيانات.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <BookContext.Provider value={{ books, loading, error }}>
      {children}
    </BookContext.Provider>
  );
};

// 4️⃣ هوك مخصص للوصول للكتب
export const useBooks = () => useContext(BookContext); 