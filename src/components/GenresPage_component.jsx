"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { useBooks } from "../contexts/useBooks";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../contexts/UserContext";
import { useCart } from "../contexts/CartContext";
import { Edit2, ShoppingBag, Star, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import { FaStar } from "react-icons/fa";
import {
  FaBook, FaLaptopCode, FaMagic, FaHistory, FaHeart, FaMusic, FaMapMarkerAlt,
  FaFlask, FaBriefcase, FaMosque, FaLandmark, FaGlobe, FaBalanceScale,
  FaBullhorn, FaUniversity, FaUsers, FaTools, FaAccessibleIcon, FaCoins,
  FaBrain, FaUtensils, FaGavel, FaHeadphones, FaHandsHelping, FaChalkboardTeacher, FaPalette, FaChild
} from "react-icons/fa";
import Head from "next/head";

const genreIcons = {
  "أحدث الإصدارات": Star,
  "علمية": FaFlask,
  "إدارة": FaBriefcase,
  "دينية": FaMosque,
  "تاريخ": FaHistory,
  "سياحة وفنادق": FaMapMarkerAlt,
  "ثقافية": FaLandmark,
  "ثقافية متنوعة": FaGlobe,
  "متنوعة": FaGlobe,
  "محاسبة": FaBalanceScale,
  "إعلام": FaBullhorn,
  "مكتبات": FaUniversity,
  "تنمية بشرية": FaUsers,
  "علم اجتماع": FaUsers,
  "خدمة اجتماعية": FaHandsHelping,
  "هندسية": FaTools,
  "احتياجات خاصة": FaAccessibleIcon,
  "اقتصاد": FaCoins,
  "فلسفة": FaBrain,
  "تربية": FaChalkboardTeacher,
  "إدارة تربوية": FaChalkboardTeacher,
  "تربية موسيقية ": FaHeadphones,
  "أطعمة ومأكولات": FaUtensils,
  "علوم سياسية": FaGavel,
  "علوم حاسب": FaLaptopCode,
  "علم نفس": FaBrain,
  "خيال": FaMagic,
  "رومانس": FaHeart,
  "غير مصنف": FaPalette,
  "أطفال": FaChild
};

// مكون كارت الكتاب الجديد مع الأنيميشن المتطور
function BookCard({ book, index }) {
  const { user } = useUser();
  const { addToCart } = useCart();
  const router = useRouter();
  const canEdit = user?.role === "admin";
  
  // عرض أول 3 كلمات فقط من العنوان، مع التوقف عند "أو" أو "()"
  const getTrimmedTitle = (title) => {
    if (!title) return "بدون عنوان";
    
    let processedTitle = title;
    
    // إذا كان العنوان يحتوي على "أو"، اقف عندها
    if (title.includes("أو")) {
      const parts = title.split("أو");
      processedTitle = parts[0].trim();
    }
    
    // إذا كان العنوان يحتوي على "()"، اقف عندها
    if (processedTitle.includes("(")) {
      const parts = processedTitle.split("(");
      processedTitle = parts[0].trim();
    }
    
    // اعرض أول 3 كلمات من النص المعالج
    const words = processedTitle.split(" ").slice(0, 3);
    return words.join(" ");
  };
  
  const trimmedTitle = getTrimmedTitle(book.title);
  
  // تحقق إذا كان الكتاب جديد (آخر سنتين)
  const isNewBook = book.year && (new Date().getFullYear() - book.year) <= 2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      whileHover={{ 
        scale: 1.05,
        y: -10,
        transition: { duration: 0.3 }
      }}
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 cursor-pointer"
    >
      {/* Badge جديد */}
      {isNewBook && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + index * 0.1 }}
          className="absolute top-3 right-3 z-20 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg"
        >
          <Sparkles className="w-3 h-3" />
          جديد
        </motion.div>
      )}

      {/* صورة الكتاب */}
      <div className="relative overflow-hidden">
        <img
          src={book.imageUrl || "/no-image.jpg"}
          alt={book.title || "صورة الكتاب"}
          className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay عند Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* أزرار التفاعل */}
        <div className="absolute top-3 left-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          {/* زر السلة */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(book);
            }}
            className="bg-indigo-600 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-200 cursor-pointer"
            title="إضافة إلى السلة"
          >
            <ShoppingBag className="w-4 h-4" />
          </motion.button>

          {/* زر التعديل للمدير */}
                          {canEdit && (book.firebaseId || book.id) && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
                              onClick={() => (book.firebaseId || book.id) && router.push(`/edit-book/${book.firebaseId || book.id}`)}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-2 rounded-full shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-200 cursor-pointer"
              title="تعديل الكتاب"
            >
              <Edit2 className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>

      {/* معلومات الكتاب */}
      <div className="p-4">
        <Link href={`/book/${book.id}`} className="block">
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300">
            {trimmedTitle}
          </h3>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-1">
            {book.author || "غير معروف"}
          </p>
          
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-indigo-600">
              {book.price ? (<span dir="ltr" style={{display:'inline-block'}}>{book.price} EGP</span>) : "غير محدد"}
            </span>
            
            {book.year && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {book.year}
              </span>
            )}
          </div>
        </Link>
      </div>

      {/* تأثيرات خلفية متحركة */}
      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />
      <div className="absolute -bottom-10 -left-10 w-16 h-16 bg-gradient-to-tr from-pink-200/30 to-yellow-200/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />
    </motion.div>
  );
}

export default function GenresPage() {
  const { books, loading, error } = useBooks();
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [genreLoading, setGenreLoading] = useState(false);
  const bookListRef = useRef(null);

  // استخراج التصنيفات من URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const genreParam = urlParams.get('genre');
      if (genreParam) {
        const decodedGenre = decodeURIComponent(genreParam);
        console.log('Genre from URL:', decodedGenre); // للتأكد من القيمة
        setSelectedGenre(decodedGenre);
      }
    }
  }, []);

  const genres = useMemo(() => {
    const allGenres = new Set(
      books.map((b) => (b.genre || "غير مصنف").trim())
    );
    const sorted = ["أحدث الإصدارات", ...Array.from(allGenres).filter(g => g !== "أحدث الإصدارات")];
    
    // إضافة التصنيف المحدد من URL إذا لم يكن موجوداً
    if (selectedGenre && !sorted.includes(selectedGenre)) {
      sorted.unshift(selectedGenre);
    }
    
    return sorted;
  }, [books, selectedGenre]);

  const filteredBooks = useMemo(() => {
    if (!selectedGenre) return [];
    
    console.log('Filtering books for genre:', selectedGenre);
    
    if (selectedGenre === "أحدث الإصدارات") {
      const latestBooks = [...books]
        .filter((book) => book.imageUrl && book.imageUrl.trim() !== "")
        .sort((a, b) => (b.year || 0) - (a.year || 0))
        .slice(0, 50);
      console.log('Latest books count:', latestBooks.length);
      return latestBooks;
    }
    
    const filtered = books.filter(
      (book) => (book.genre || "غير مصنف").trim() === selectedGenre
    );
    console.log('Filtered books count:', filtered.length);
    return filtered;
  }, [books, selectedGenre]);

  useEffect(() => {
    if (selectedGenre && bookListRef.current) {
      bookListRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedGenre]);

  const handleGenreSelect = (genre) => {
    setGenreLoading(true);
    setSelectedGenre(null);
    setTimeout(() => {
      setSelectedGenre(genre);
      setGenreLoading(false);
    }, 300);
  };

  const bookVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.3 } },
  };

  return (
    <>
      <Head>
        <title>التصنيفات | مؤسسة طيبة للنشر والتوزيع</title>
        <meta name="description" content="استعرض جميع تصنيفات الكتب المتوفرة في مؤسسة طيبة للنشر والتوزيع. اختر التصنيف المناسب واكتشف كتبًا جديدة في مجالات متنوعة." />
      </Head>
      <Navbar />
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.h1
          className="text-3xl sm:text-4xl mt-20 font-extrabold text-indigo-700 mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          تصنيفات الكتب
        </motion.h1>

        {loading && (
          <div className="flex items-center justify-center min-h-[50vh]">
            <span className="text-indigo-600 text-xl font-semibold animate-pulse">
              جار التحميل...
            </span>
          </div>
        )}

        {error && (
          <div className="text-center text-red-600 font-bold text-lg mt-10">
            ❌ خطأ أثناء تحميل البيانات: {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 mb-6 justify-end flex-row-reverse"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.07,
                    delayChildren: 0.1,
                  },
                },
              }}
            >
              {genres.map((genre) => {
                const Icon = genre === "أحدث الإصدارات" ? Star : (genreIcons[genre] || FaBook);
                const selected = selectedGenre === genre && !genreLoading;
                
                // للتأكد من أن التصنيف المحدد يتم تمييزه
                console.log(`Genre: ${genre}, Selected: ${selected}, Current: ${selectedGenre}`);

                return (
                  <motion.button
                    key={genre}
                    onClick={() => handleGenreSelect(genre)}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex flex-col items-center justify-center p-4 sm:p-5 rounded-xl cursor-pointer shadow-md border-2 transition-all duration-300 text-center ${
                      selected
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-100"
                    }`}
                    variants={bookVariants}
                  >
                    <div className="text-3xl sm:text-4xl mb-2">
                      <Icon className={selected ? "text-white" : "text-indigo-600"} />
                    </div>
                    <span className="text-sm sm:text-base font-semibold">{genre}</span>
                  </motion.button>
                );
              })}
            </motion.div>

            {genreLoading && (
              <div className="flex justify-center mb-8">
                <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {selectedGenre && !genreLoading && (
                <motion.div
                  key={selectedGenre}
                  ref={bookListRef}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.h2
                    className="text-xl sm:text-2xl font-bold text-indigo-800 mb-6 text-right"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    📚 {selectedGenre}
                  </motion.h2>

                  {filteredBooks.length === 0 ? (
                    <motion.p
                      className="text-center text-gray-500 text-lg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      لا توجد كتب لهذا التصنيف
                    </motion.p>
                  ) : (
                    <motion.div
                      layout
                      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                      initial="hidden"
                      animate="visible"
                      variants={{
                        visible: {
                          transition: {
                            staggerChildren: 0.1,
                          },
                        },
                      }}
                    >
                      {filteredBooks.map((book, index) => (
                        <BookCard key={book.id} book={book} index={index} />
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </>
  );
}
