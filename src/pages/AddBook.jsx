"use client";

import { useState } from "react";
import { db } from "../firebase/firebase";
import { addDoc, collection, Timestamp, query, where, getDocs } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Head from "next/head";

export default function AddBook() {
  const router = useRouter();

  // حالات الحقول
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [isbn, setIsbn] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // دالة الإضافة
  const handleAdd = async (e) => {
    e.preventDefault();

    // تحقق من تعبئة الحقول المطلوبة
    if (!isbn || !title || !author || !year || !price) {
      return toast.error("من فضلك املأ البيانات الأساسية (ISBN، العنوان، المؤلف، السنة، السعر).");
    }

    // تحويل السنة والسعر إلى أرقام
    const yearNum = parseInt(year);
    const priceNum = parseFloat(price);

    if (isNaN(yearNum) || isNaN(priceNum)) {
      return toast.error("الرجاء إدخال أرقام صحيحة للسنة والسعر.");
    }

    setLoading(true);

    try {
      // تحقق إذا ISBN موجود مسبقاً
      const q = query(collection(db, "books"), where("isbn", "==", isbn));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        toast.error("❌ هذا الرقم ISBN موجود بالفعل.");
        setLoading(false);
        return;
      }

      let imageUrlToSave = "/no-image.jpg"; // صورة افتراضية

      // رفع الصورة إذا تم اختيارها
      if (imageFile) {
      // تحقق من نوع الملف (صورة فقط)
      if (!imageFile.type.startsWith("image/")) {
        toast.error("📛 الملف المرفوع ليس صورة");
        setLoading(false);
        return;
      }

      // رفع الصورة إلى Cloudinary
      const formData = new FormData();
      formData.append("file", imageFile);
        formData.append("upload_preset", "Tiba_book_upload");

      const res = await fetch("https://api.cloudinary.com/v1_1/dst7nbcae/image/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log("📦 استجابة Cloudinary:", data);

        if (data.secure_url) {
          imageUrlToSave = data.secure_url;
        } else {
          console.warn("فشل رفع الصورة، سيتم استخدام الصورة الافتراضية");
        }
      }

      // حفظ بيانات الكتاب في Firestore
      await addDoc(collection(db, "books"), {
        title,
        author,
        year: yearNum,
        price: priceNum,
        isbn,
        description: description || "", // وصف فارغ إذا لم يتم إدخاله
        imageUrl: imageUrlToSave,
        createdAt: Timestamp.now(),
      });

      toast.success("✅ تم إضافة الكتاب بنجاح!");
      router.push("/dashboard");
    } catch (error) {
      console.error("خطأ أثناء الإضافة:", error);
      toast.error("❌ حدث خطأ أثناء الإضافة.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>إضافة كتاب جديد | مؤسسة طيبة للنشر والتوزيع</title>
        <meta name="description" content="أضف كتابًا جديدًا إلى مكتبة مؤسسة طيبة للنشر والتوزيع بسهولة وسرعة من خلال هذه الصفحة." />
      </Head>
      <motion.div 
        className="max-w-xl mx-auto mt-28 px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="flex items-center justify-between mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.h2 
            className="text-2xl font-bold text-indigo-700"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            📘 إضافة كتاب جديد
          </motion.h2>
          <button
            onClick={() => router.back()}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 cursor-pointer flex items-center gap-2 transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            رجوع
          </button>
        </motion.div>

        <motion.form 
          onSubmit={handleAdd} 
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <label className="block mb-1 font-medium">رقم ISBN</label>
            <input
              type="text"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              className="w-full border p-3 rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300"
              required
            />
          </motion.div>

          <div>
            <label className="block mb-1 font-medium">عنوان الكتاب</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-3 rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">اسم المؤلف</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full border p-3 rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">سنة النشر</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full border p-3 rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">السعر (EGP)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border p-3 rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300"
              required
              min="0"
              step="0.01"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">وصف مختصر</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border p-3 rounded h-28 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300"
              placeholder="أضف وصفاً مختصراً للكتاب..."
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">صورة الغلاف</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="w-full border p-3 rounded transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent hover:border-indigo-300 cursor-pointer"
            />
          </div>

          {imageFile && (
            <div className="animate-fadeIn">
              <img
                src={URL.createObjectURL(imageFile)}
                alt="معاينة الصورة"
                className="max-h-48 mt-2 rounded border shadow-lg transition-all duration-300 hover:shadow-xl"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 mb-10 text-white px-6 py-2 rounded hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? "جاري الإضافة..." : "📥 إضافة الكتاب"}
          </button>
        </motion.form>
      </motion.div>
    </>
  );
} 