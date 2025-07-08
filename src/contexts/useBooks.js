"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const snapshot = await getDocs(collection(db, "books"));
        const booksList = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            firebaseId: doc.id,
          id: doc.id,
            ...data,
          };
        }).filter(book => book.firebaseId && book.id); // التأكد من وجود المعرف
        setBooks(booksList);
      } catch (err) {
        console.error("خطأ في تحميل الكتب:", err);
        setError("حدث خطأ في تحميل الكتب");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return { books, loading, error };
} 