"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookCover } from "book-cover-3d";
import { useBooks } from "../contexts/useBooks";
import Image from "next/image";

export default function HeroHeader() {
  const { books, loading } = useBooks();

  // جلب أحدث 6 كتب مع صورة
  const latestBooks = !loading && books.length > 0
    ? [...books]
        .filter((b) => b.imageUrl && b.imageUrl.trim() !== "")
        .sort((a, b) => (b.year || 0) - (a.year || 0))
        .slice(0, 6)
        .map((b, i) => ({ id: b.id, img: b.imageUrl }))
    : [
        { id: 1, img: "/assets/1.jpg" },
        { id: 2, img: "/assets/5.jpg" },
        { id: 3, img: "/assets/3.jpg" },
        { id: 4, img: "/assets/4.jpg" },
        { id: 5, img: "/assets/6.jpg" },
        { id: 6, img: "/assets/2.jpg" },
      ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const visibilityClasses = [
    "block",
    "hidden sm:block",
    "hidden md:block",
    "hidden lg:block",
    "hidden xl:block",
    "hidden 2xl:block",
  ];

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* خلفية متحركة 3D جامدة + موجات زجاجية */}
      <div className="absolute inset-0 -z-20 w-full h-full overflow-hidden">
        {/* gradient متحرك */}
        <div className="absolute inset-0 w-full h-full animate-gradient bg-[length:400%_400%] bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] opacity-90" />
        {/* أشكال 3D متحركة */}
        <div className="absolute left-1/4 top-1/4 w-80 h-80 bg-gradient-to-tr from-[#7f6fff] to-[#ff6fcb] rounded-full blur-2xl opacity-60 animate-float-slow shadow-2xl" style={{filter:'drop-shadow(0 0 60px #7f6fff88)'}} />
        <div className="absolute right-10 bottom-20 w-64 h-64 bg-gradient-to-br from-[#6fffd6] to-[#7f6fff] rounded-3xl blur-xl opacity-50 animate-float shadow-xl rotate-12" style={{filter:'drop-shadow(0 0 40px #6fffd688)'}} />
        <svg className="absolute left-10 bottom-10 w-60 h-60 opacity-40 animate-spin-slow" viewBox="0 0 200 200"><polygon points="100,10 190,190 10,190" fill="#ff6fcb" opacity="0.3"/></svg>
        {/* موجات زجاجية شفافة */}
        <svg className="w-full h-full absolute inset-0" viewBox="0 0 1440 900" fill="none">
          <path d="M0,700 Q360,600 720,700 T1440,700 V900 H0 Z" fill="#fff" opacity="0.13" />
          <path d="M0,800 Q400,750 900,850 T1440,800 V900 H0 Z" fill="#fff" opacity="0.09" />
        </svg>
      </div>
      {/* مربع أو مستطيل شفاف عصري في الأعلى */}
      <div className="absolute top-0 left-1/4 w-80 h-32 bg-white/20 rounded-2xl shadow-xl opacity-30 z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white flex flex-col md:flex-row items-center justify-between w-full gap-20">
        {/* النص والزر */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left gap-6 order-1 md:order-none">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight   text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.5)] filter "
          >
            مؤسسة طيبة <br />
            <span className="text-4xl me-30 ">للنشر والتوزيع</span>
            <br />
            <span className="text-2xl sm:text-3xl text-indigo-100 block mt-2">
              اكتشف عالم الكتب
            </span>
          </motion.h1>

          {/* الكتب بين الجملتين - فقط في الشاشات الصغيرة */}
          <motion.div
            className="flex gap-4 justify-center md:hidden"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {latestBooks.slice(0, 3).map((book) => (
              <motion.div
                key={book.id}
                variants={itemVariants}
                whileHover={{
                  scale: 1.08,
                  rotateZ: 1.5,
                  boxShadow: "0 15px 40px rgba(255, 255, 255, 0.3)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <BookCover
                  width={100}
                  height={150}
                  thickness={20}
                  rotate={-10 + (book.id % 3) * 10}
                  rotateHover={10}
                  bgColor="#ffffff"
                  pagesOffset={3}
                  style={{
                    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                    borderRadius: "6px",
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  <Image
                    src={book.img}
                    alt={`Book ${book.id}`}
                    width={100}
                    height={150}
                    className="w-full h-full object-cover rounded-sm"
                    loading="lazy"
                    sizes="100px"
                  />
                </BookCover>
              </motion.div>
            ))}
          </motion.div>

          {/* الجملة الثانية */}
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-indigo-100 max-w-md"
          >
            انطلق في رحلة معرفية ساحرة واستكشف مئات الكتب 📚<br />
            <span className="block text-right">في شتى المجالات.</span>
          </motion.p>

          {/* زر تصفح الآن */}
          <motion.a
            href="#books"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-indigo-700 font-bold px-8 py-4 rounded-full shadow-xl text-lg transition-all duration-300 hover:bg-indigo-100 mx-auto md:mx-0 text-center"
          >
            تصفح الآن 📖
          </motion.a>
        </div>

        {/* الكتب العادية - تظهر فقط من md فما فوق */}
        <motion.div
          className="w-full md:w-1/2  flex-wrap gap-10 justify-center hidden md:flex"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {latestBooks.map((book, index) => (
            <motion.div
              key={book.id}
              className={`${visibilityClasses[index]} shrink-0`}
              variants={itemVariants}
              whileHover={{
                scale: 1.08,
                rotateZ: 1.5,
                boxShadow: "0 15px 40px rgba(255, 255, 255, 0.3)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <BookCover
                width={150}
                height={210}
                thickness={22}
                rotate={-10 + (book.id % 3) * 10}
                rotateHover={10}
                bgColor="#ffffff"
                pagesOffset={3}
                style={{
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  borderRadius: "6px",
                  transition: "all 0.3s ease-in-out",
                }}
              >
                <Image
                  src={book.img}
                  alt={`Book ${book.id}`}
                  width={150}
                  height={210}
                  className="w-full h-full object-cover rounded-sm"
                  loading="lazy"
                  sizes="150px"
                />
              </BookCover>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 