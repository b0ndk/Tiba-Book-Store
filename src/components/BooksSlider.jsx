"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../contexts/UserContext";
import { useCart } from "../contexts/CartContext";
import { Edit2, User, DollarSign, ChevronLeft, ChevronRight, ShoppingBag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";

// مكون كارت الكتاب للصفحة الرئيسية (التصميم القديم)
function HomeBookCard({ book }) {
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

  return (
    <div className="relative group flex flex-col">
      <Link href={`/book/${book.id}`} className="block">
        {/* Book Cover Only */}
        <div className="relative w-full aspect-[3/4] overflow-hidden">
          <Image
            src={book.imageUrl || "/no-image.jpg"}
            alt={book.title || "صورة الكتاب"}
            width={300}
            height={400}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1"
            loading="lazy"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          />
        </div>
        {/* Info below image, moves up and gets bg/shadow on hover */}
        <div className="mt-2 text-center transition-all duration-200 group-hover:-translate-y-2 group-hover:bg-white group-hover:shadow-lg rounded-md px-2 py-2">
          <div className="font-bold text-gray-900 text-base line-clamp-1">{trimmedTitle}</div>
          <div className="text-xs text-gray-500 mt-1 line-clamp-1 flex items-center justify-center gap-1">
            {book.author || "غير معروف"}
          </div>
          <div className="font-bold text-indigo-700 text-sm mt-1 flex items-center justify-center gap-1">
            {book.year && (
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{book.year}</span>
            )}
            <DollarSign className="w-3 h-3" />
            {book.price ? (
              <span dir="ltr" style={{display:'inline-block'}}>{book.price} EGP</span>
            ) : "غير محدد"}
          </div>
        </div>
      </Link>
      {/* Cart Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          e.currentTarget.disabled = true; // منع النقر المتعدد
          addToCart(book);
          const button = e.currentTarget;
          button.classList.add('animate-cart-bounce');
          setTimeout(() => {
            button.classList.remove('animate-cart-bounce');
            button.disabled = false; // إعادة تفعيل الزر
          }, 1000);
        }}
        className="absolute top-3 right-3 bg-indigo-600 text-white p-2 shadow-lg hover:bg-indigo-700 border border-indigo-500 rounded-full transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        title="إضافة إلى السلة"
      >
        <ShoppingBag className="w-4 h-4" />
      </button>

      {/* Edit Button for Admin */}
      {canEdit && (book.firebaseId || book.id) && (
        <button
          onClick={() => router.push(`/edit-book/${book.firebaseId || book.id}`)}
          className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-black p-2 shadow-xl hover:from-yellow-500 hover:to-yellow-400 border-2 border-yellow-300 rounded-full transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-400/60 cursor-pointer"
          title="تعديل الكتاب"
        >
          <Edit2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

// مكون كارت الكتاب الجديد مع الأنيميشن المتطور
function BookCard({ book, index = 0 }) {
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
    <Link href={`/book/${book.id}`} className="block h-full">
      <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 cursor-pointer h-full">
        {/* Badge جديد */}
        {isNewBook && (
          <div className="absolute top-3 right-3 z-20 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
            <Sparkles className="w-3 h-3" />
            جديد
          </div>
        )}
        {/* صورة الكتاب */}
        <div className="relative overflow-hidden">
          <Image
            src={book.imageUrl || "/no-image.jpg"}
            alt={book.title || "صورة الكتاب"}
            width={300}
            height={256}
            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Overlay عند Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {/* أزرار التفاعل */}
          <div className="absolute top-3 left-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            {/* زر السلة */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(book);
              }}
              className="bg-indigo-600 text-white p-2 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-200 cursor-pointer"
              title="إضافة إلى السلة"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
            {/* زر التعديل للمدير */}
            {canEdit && (book.firebaseId || book.id) && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  router.push(`/edit-book/${book.firebaseId || book.id}`);
                }}
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-2 rounded-full shadow-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-200 cursor-pointer"
                title="تعديل الكتاب"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        {/* معلومات الكتاب */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors duration-300 text-right">
            {trimmedTitle}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-1 text-right">
            {book.author || "غير معروف"}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {book.year || "غير محدد"}
            </span>
            <span className="text-lg font-bold text-indigo-600">
              {book.price ? (
                <span dir="ltr" style={{display:'inline-block'}}>{book.price} EGP</span>
              ) : "غير محدد"}
            </span>
          </div>
        </div>
        {/* تأثيرات خلفية متحركة */}
        <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />
        <div className="absolute -bottom-10 -left-10 w-16 h-16 bg-gradient-to-tr from-pink-200/30 to-yellow-200/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />
      </div>
    </Link>
  );
}

export default function BooksSlider({ books, title = "الكتب", showNavigation = true, isHome = false }) {
  const [autoplayDelay, setAutoplayDelay] = useState(0);

  if (!books || books.length === 0) {
    return (
      <div className="text-center text-gray-500 font-bold text-lg py-10">
        لا توجد كتب متاحة
      </div>
    );
  }

  // إذا كان عدد الكتب قليل، اعرضها في grid بدلاً من slider
  if (books.length <= 3) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {books.map((book, index) => (
          <div key={`${book.id}-${index}`} className="h-full">
            <BookCard book={book} index={index} />
          </div>
        ))}
      </div>
    );
  }

  // breakpoints و حساب أكبر قيمة slidesPerView
  const breakpoints = {
    0: { slidesPerView: 2, spaceBetween: 12 }, // الموبايل الصغير
    640: { slidesPerView: 3, spaceBetween: 20 }, // التابلت
    1024: { slidesPerView: 6, spaceBetween: 24 }, // الديسكتوب
  };
  const maxSlidesPerView = Math.max(
    2, // القيمة الافتراضية
    ...Object.values(breakpoints).map(bp => bp.slidesPerView)
  );
  const enableLoop = books.length > maxSlidesPerView;

  return (
    <div className="relative" style={{padding:0, margin:0}}>
      {showNavigation && enableLoop && (
        <>
          <button className="swiper-button-prev-custom fixed right-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white rounded-full shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-indigo-600 hover:text-white transition-all duration-200 cursor-pointer">
            <ChevronRight className="w-7 h-7" />
          </button>
          <button className="swiper-button-next-custom fixed left-0 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white rounded-full shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-indigo-600 hover:text-white transition-all duration-200 cursor-pointer">
            <ChevronLeft className="w-7 h-7" />
          </button>
        </>
      )}
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={16}
        slidesPerView={2}
        breakpoints={breakpoints}
        navigation={enableLoop ? { nextEl: '.swiper-button-next-custom', prevEl: '.swiper-button-prev-custom' } : false}
        speed={350}
        loop={enableLoop}
        slidesOffsetBefore={0}
        slidesOffsetAfter={0}
        centeredSlides={false}
        initialSlide={0}
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }}
        onAutoplay={(swiper) => {
          if (autoplayDelay !== 6000) setAutoplayDelay(6000);
        }}
        className="books-swiper"
      >
        {books.map((book, index) => (
          <SwiperSlide key={`${book.id}-${index}`} className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="h-full"
            >
              <BookCard book={book} index={index} />
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
      <style jsx global>{`
        .books-swiper {
          overflow: visible !important;
        }
        .books-swiper .swiper-slide {
          height: auto;
          width: 50% !important;
        }
        .books-swiper .swiper-wrapper {
          align-items: stretch;
        }
        /* Hide pagination bullets */
        .books-swiper .swiper-pagination {
          display: none !important;
        }
        @media (min-width: 640px) {
          .books-swiper .swiper-slide {
            width: 33.333% !important;
          }
        }
        @media (min-width: 1024px) {
          .books-swiper .swiper-slide {
            width: 16.666% !important;
          }
        }
      `}</style>
    </div>
  );
} 