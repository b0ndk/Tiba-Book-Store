"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useBooks } from "../../../contexts/useBooks";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BookCover } from "book-cover-3d";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../../../contexts/CartContext";
import Head from "next/head";
import Image from "next/image";

export default function BookDetails() {
  const params = useParams();
  const id = params.id;
  const { books, loading: booksLoading } = useBooks();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState("");

  useEffect(() => {
    if (!booksLoading && books.length > 0) {
      const foundBook = books.find((b) => String(b.id) === String(id));
      setBook(foundBook);
      setLoading(false);
    }
  }, [books, booksLoading, id]);

  const copyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url)
      .then(() => setCopySuccess("✅ تم نسخ رابط الكتاب!"))
      .catch(() => setCopySuccess("❌ فشل نسخ الرابط"));
    setTimeout(() => setCopySuccess(""), 3000);
  };

  if (loading || booksLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-white via-indigo-100 to-indigo-200">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-white via-indigo-100 to-indigo-200 px-4 text-center">
        <p className="font-playpen text-xl text-gray-600 mb-4">
          ❌ الكتاب غير موجود
        </p>
        <Link
          href="/"
          className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700 transition font-playpen"
        >
          العودة إلى الكتب
        </Link>
      </div>
    );
  }

  const {
    title = "بدون عنوان",
    description = "لا يوجد وصف.",
    author = "غير معروف",
    year = "غير محدد",
    genre = "غير مصنف",
    price,
    imageUrl,
  } = book;

  const waMessage = `السلام عليكم، أريد الاستفسار عن كتاب "${title}" من تطبيق مكتبتنا. هل يمكنكم تزويدي بالمزيد من التفاصيل؟`;

  return (
    <>
      <Head>
        <title>{`${title} | مؤسسة طيبة للنشر والتوزيع`}</title>
        <meta name="description" content={`تفاصيل كتاب: ${title}. المؤلف: ${author}. التصنيف: ${genre}. سنة النشر: ${year}. ${description?.slice(0, 120)}`} />
      </Head>
      <motion.div
        className="min-h-screen bg-gradient-to-br from-white via-indigo-100 to-indigo-200 flex items-center justify-center py-10 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <motion.div
          className="bg-white rounded-3xl p-8 md:p-14 max-w-7xl w-full font-playpen text-right relative"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          {/* زر العودة */}
          <motion.div
            className="absolute top-5 left-5"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link
              href="/"
              className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 transition font-playpen"
            >
              ← العودة
            </Link>
          </motion.div>

          <div className="flex flex-col lg:flex-row-reverse gap-10 items-center mt-8">
            {/* غلاف 3D */}
            <motion.div
              className="relative w-full lg:w-[40%] flex justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{
                scale: 1.08,
                rotateZ: 1.5,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <BookCover
                width={240}
                height={340}
                thickness={28}
                rotate={-10}
                rotateHover={15}
                bgColor="#fdfdfd"
                pagesOffset={4}
                style={{
                  boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
                  borderRadius: "6px",
                  transition: "all 0.3s ease-in-out",
                }}
              >
                <Image
                  src={imageUrl || "/no-image.jpg"}
                  alt={title}
                  width={240}
                  height={340}
                  className="w-full h-full object-cover rounded"
                  priority
                />
              </BookCover>
            </motion.div>

            {/* التفاصيل */}
            <div className="flex-1 space-y-7 text-gray-800">
              <h1 className="text-4xl font-bold text-indigo-800 font-playpen">{title}</h1>
              <p className="text-lg leading-relaxed font-playpen">{description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-lg font-playpen">
                <p><strong>✍ المؤلف:</strong> {author}</p>
                <p><strong>📅 سنة النشر:</strong> {year}</p>
                <p><strong>🏷️ التصنيف:</strong> {genre}</p>
                <p><strong>💵 السعر:</strong> {price ? `${price} EGP` : "غير محدد"}</p>
              </div>

              {/* أزرار الإجراءات */}
              <div className="flex flex-wrap gap-4 mt-6">
                {/* زر إضافة إلى السلة */}
                <motion.button
                  onClick={(e) => {
                    e.currentTarget.disabled = true; // منع النقر المتعدد
                    addToCart(book);
                    setTimeout(() => {
                      e.currentTarget.disabled = false; // إعادة تفعيل الزر
                    }, 1000);
                  }}
                  className="inline-flex items-center gap-3 bg-indigo-600 text-white px-6 py-4 rounded-lg shadow-md font-playpen hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ShoppingBag className="w-5 h-5" />
                  إضافة إلى السلة
                </motion.button>

                {/* زر واتساب */}
                <motion.a
                  href={`https://wa.me/201091848808?text=${encodeURIComponent(waMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-lg shadow-md font-playpen hover:bg-green-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                    alt="واتساب"
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                  تواصل معنا عبر واتساب
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
} 