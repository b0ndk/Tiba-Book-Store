"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { useBooks } from "../contexts/useBooks";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import dynamic from 'next/dynamic';
import {
  FaFlask, FaBriefcase, FaMosque, FaHistory, FaMapMarkerAlt,
  FaLandmark, FaGlobe, FaBalanceScale, FaBullhorn, FaUniversity,
  FaUsers, FaHandsHelping, FaTools, FaAccessibleIcon, FaCoins,
  FaBrain, FaChalkboardTeacher, FaHeadphones, FaUtensils, FaGavel,
  FaLaptopCode, FaMagic, FaHeart, FaPalette, FaChild
} from "react-icons/fa";
import Head from "next/head";

const BooksSlider = dynamic(() => import("../components/BooksSlider"), {
  loading: () => <div className="text-center py-8">جاري تحميل السلايدر...</div>,
  ssr: false
});

const genreIcons = {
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

export default function Books() {
  const { books, loading, error } = useBooks();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("الكل");
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(20);
  const loaderRef = useRef(null);

  const priorityGenres = ["علوم حاسب", "علم نفس", "تربية", "إدارة"];

  const genres = useMemo(() => {
    const allGenres = Array.from(new Set(books.map((book) => book.genre?.trim().replace("ه", "ة") || "غير مصنف")));
    // إزالة التصنيفات الفارغة والمكررة
    const cleanGenres = allGenres.filter(genre => genre && genre.trim() !== "");
    return ["الكل", ...cleanGenres];
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const genre = book.genre?.trim().replace("ه", "ة") || "غير مصنف";
      const matchesGenre = selectedGenre === "الكل" || genre === selectedGenre;
      const matchesSearch = book.title?.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesGenre && matchesSearch;
    });
  }, [books, searchTerm, selectedGenre]);

  const categorizedBooks = useMemo(() => {
    return filteredBooks.reduce((acc, book) => {
      const genre = book.genre?.trim().replace("ه", "ة") || "غير مصنف";
      if (!acc[genre]) acc[genre] = [];
      acc[genre].push(book);
      return acc;
    }, {});
  }, [filteredBooks]);

  const latestBooks = useMemo(() => {
    return [...books]
      .filter((book) => book.imageUrl?.trim())
      .sort((a, b) => (b.year || 0) - (a.year || 0))
      .slice(0, 12);
  }, [books]);

  const genresWithoutAll = genres.filter((g) => g !== "الكل");
  const scrollRef = useRef(null);
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    let animationFrame;
    function autoScroll() {
      if (!isHovered) {
        if (scrollContainer.scrollLeft <= 0) {
          scrollContainer.scrollLeft = scrollContainer.scrollWidth;
        }
        scrollContainer.scrollLeft -= 1;
      }
      animationFrame = requestAnimationFrame(autoScroll);
    }
    animationFrame = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [genresWithoutAll.length, isHovered]);

  // Infinite Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      if (!loaderRef.current) return;
      const rect = loaderRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        setVisibleCount((prev) => prev + 20);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-[50vh]"><Loader2 className="h-10 w-10 animate-spin text-indigo-600" /></div>;
  if (error) return <div className="text-center text-red-600 font-bold text-lg mt-10">❌ خطأ أثناء تحميل البيانات: {error}</div>;

  return (
    <>
      <Head>
        <title>كل الكتب | مؤسسة طيبة للنشر والتوزيع</title>
        <meta name="description" content="تصفح جميع الكتب المتوفرة في مؤسسة طيبة للنشر والتوزيع. ابحث عن كتبك المفضلة حسب التصنيف أو المؤلف أو السنة." />
      </Head>
      <section id="books" className="scroll-smooth bg-gradient-to-br from-indigo-50 via-white to-indigo-100 min-h-screen pt-10">
        <div className="backdrop-blur-sm bg-white/80 py-10 shadow-xl rounded-t-xl">
          <div className="xl:px-0 px-4 mb-6 sm:max-w-7xl sm:mx-auto">
            <input
              type="text"
              placeholder="🔍 ابحث باسم الكتاب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-4 border border-indigo-200 rounded-lg mb-6 text-right focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-md"
            />

            <motion.div
              ref={scrollRef}
              className="flex gap-2 justify-start mb-4 overflow-x-auto flex-nowrap whitespace-nowrap no-scrollbar"
              dir="ltr"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ WebkitOverflowScrolling: "touch" }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {genresWithoutAll.map((genre, genreIndex) => {
                const Icon = genreIcons[genre];
                return (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.1 }}
                    key={`${genre}-0-${genreIndex}`}
                    onClick={() => setSelectedGenre(genre)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow transition-all duration-0 cursor-pointer border-2 ${selectedGenre === genre ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-indigo-600 border-indigo-300 hover:bg-indigo-50"}`}
                  >
                    {Icon && <Icon className="w-4 h-4" />} <span>{genre}</span>
                  </motion.button>
                );
              })}
            </motion.div>

            <div className="flex justify-center mt-4 mb-8 px-4 gap-2">
              <button
                onClick={() => setSelectedGenre("الكل")}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold shadow transition-all duration-0 cursor-pointer border-2 ${selectedGenre === "الكل" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-indigo-600 border-indigo-300 hover:bg-indigo-50"}`}
              >
                الكل
              </button>
              <Link href="/genres">
                <motion.button whileTap={{ scale: 0.95 }} whileHover={{ scale: 1.1 }} className="px-4 cursor-pointer py-2 rounded-full text-sm font-semibold border-2 border-indigo-400 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition">
                  المزيد ⏩
                </motion.button>
              </Link>
            </div>

            {/* 🆕 قسم أحدث الإصدارات */}
            {searchTerm === "" && selectedGenre === "الكل" && (
              <div className="mb-10" id="latest-books">
                <Link href="/genres?genre=أحدث%20الإصدارات">
                  <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="cursor-pointer text-2xl font-bold mb-6 text-indigo-800 border-b-2 border-indigo-400 pb-2 text-right hover:text-indigo-600 transition"
                    style={{ fontFamily: "'Playpen Sans Arabic', Cairo, sans-serif" }}
                  >
                    🆕 أحدث الإصدارات
                  </motion.h2>
                </Link>
                {latestBooks.length > 0 ? (
                  <BooksSlider books={latestBooks} title="أحدث الإصدارات" />
                ) : (
                  <p className="text-center text-red-500 font-bold mt-4">لا توجد كتب حديثة تحتوي على صور.</p>
                )}
              </div>
            )}

            {filteredBooks.length === 0 ? (
              <div className="text-center text-lg text-red-500 font-bold mt-10">
                ❌ لا يوجد كتب تطابق البحث
              </div>
            ) : (
              Object.entries(categorizedBooks)
                .sort(([a], [b]) => {
                  const aIndex = priorityGenres.indexOf(a);
                  const bIndex = priorityGenres.indexOf(b);
                  if (aIndex === -1 && bIndex === -1) return 0;
                  if (aIndex === -1) return 1;
                  if (bIndex === -1) return -1;
                  return aIndex - bIndex;
                })
                .map(([genre, genreBooks], index) => (
                  <div key={`${genre}-${index}`} className="mb-10">
                    <Link href={`/genres?genre=${encodeURIComponent(genre)}`}>
                      <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="cursor-pointer text-2xl font-bold mb-6 text-indigo-800 border-b-2 border-indigo-400 pb-2 text-right hover:text-indigo-600 transition"
                        style={{ fontFamily: "'Playpen Sans Arabic', Cairo, sans-serif" }}
                      >
                        {genreIcons[genre] && React.createElement(genreIcons[genre], { className: "inline-block mr-2" })}
                        {genre}
                      </motion.h2>
                    </Link>
                    <BooksSlider books={genreBooks.slice(0, visibleCount)} title={genre} />
                  </div>
                ))
            )}
            <div ref={loaderRef} style={{ height: 40 }} />
          </div>
        </div>
      </section>
    </>
  );
} 