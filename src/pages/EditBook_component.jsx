"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { db } from "../firebase/firebase";
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  Timestamp,
} from "firebase/firestore";
import toast from "react-hot-toast";
import Head from "next/head";

export default function EditBook() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();

  // التحقق من صحة المعرف
  if (!id || id === "undefined" || id === "null") {
    toast.error("❌ معرف الكتاب غير صحيح");
    router.push("/dashboard");
    return null;
  }

  const [availableGenres, setAvailableGenres] = useState([]); // الأصناف من الداتا
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [genre, setGenre] = useState(""); // حالة genre
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  // جلب قائمة التصنيفات من كل الكتب في الداتا
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const booksCol = collection(db, "books");
        const booksSnapshot = await getDocs(booksCol);
        const genresSet = new Set();

        booksSnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.genre) genresSet.add(data.genre);
        });

        setAvailableGenres(Array.from(genresSet));
      } catch (err) {
        console.error(err);
        toast.error("❌ فشل جلب قائمة التصنيفات");
      }
    };

    fetchGenres();
  }, []);

  // جلب بيانات الكتاب الحالي
  useEffect(() => {
    const fetchBook = async () => {
      if (!id) {
        toast.error("❌ معرف الكتاب غير صحيح");
        router.push("/dashboard");
        return;
      }

      try {
        const bookRef = doc(db, "books", id);
        const bookSnap = await getDoc(bookRef);

        if (bookSnap.exists()) {
          const data = bookSnap.data();
          setTitle(data.title || "");
          setAuthor(data.author || "");
          setYear(data.year?.toString() || "");
          setPrice(data.price?.toString() || "");
          setDescription(data.description || "");
          setImageUrl(data.imageUrl || "");
          setGenre(data.genre || "");
        } else {
          toast.error("❌ لا يوجد كتاب بهذا المعرف");
          router.push("/dashboard");
        }
      } catch (err) {
        console.error("Error fetching book:", err);
        toast.error("❌ حدث خطأ أثناء تحميل البيانات");
        router.push("/dashboard");
      }
    };

    fetchBook();
  }, [id, router]);

  // الدالة التي تنفذ عملية التحديث الفعلية
  const doUpdate = async () => {
    setLoading(true);

    try {
      const yearNum = parseInt(year);
      const priceNum = parseFloat(price);

      if (isNaN(yearNum) || isNaN(priceNum)) {
        toast.error("❌ الرجاء إدخال أرقام صحيحة للسنة والسعر");
        setLoading(false);
        return;
      }

      const bookRef = doc(db, "books", id);
      const bookSnap = await getDoc(bookRef);
      const prevData = bookSnap.exists() ? bookSnap.data() : {};

      let imageUrlToSave = imageUrl;

      if (imageFile) {
        if (!imageFile.type.startsWith("image/")) {
          toast.error("📛 الملف المرفوع ليس صورة");
          setLoading(false);
          return;
        }

        const formData = new FormData();
        formData.append("file", imageFile);
        formData.append("upload_preset", "Tiba_book_upload");

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/dst7nbcae/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();

        if (data.secure_url) {
          imageUrlToSave = data.secure_url;
        } else {
          throw new Error("فشل رفع الصورة على Cloudinary");
        }
      }

      await setDoc(bookRef, {
        title,
        author,
        year: yearNum,
        price: priceNum,
        description,
        imageUrl: imageUrlToSave,
        genre,
        updatedAt: Timestamp.now(),
        createdAt: prevData.createdAt || Timestamp.now(),
      });

      toast.success("✅ تم تعديل الكتاب!");
      router.push("/dashboard");
    } catch (error) {
      console.error("Error updating book:", error);
      toast.error("❌ فشل التعديل");
    } finally {
      setLoading(false);
    }
  };

  // دالة عرض تأكيد الحفظ عن طريق toast
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!title || !author || !year || !price) {
      return toast.error("من فضلك املأ البيانات الأساسية");
    }

    toast(
      (t) => (
        <div className="flex flex-col space-y-2 text-right">
          <span>هل أنت متأكد أنك تريد حفظ التعديلات؟</span>
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 cursor-pointer"
            >
              إلغاء
            </button>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                doUpdate();
              }}
              className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 cursor-pointer"
            >
              تأكيد
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-center",
        style: { minWidth: "250px" },
      }
    );
  };

  return (
    <>
      <Head>
        <title>تعديل كتاب | مؤسسة طيبة للنشر والتوزيع</title>
        <meta name="description" content="قم بتعديل بيانات الكتب في مكتبة مؤسسة طيبة للنشر والتوزيع بسهولة وسرعة من خلال هذه الصفحة." />
      </Head>
      <div className="max-w-xl mx-auto mt-28 px-4">
        <h2 className="text-2xl text-center font-bold mb-6 text-indigo-700">✏️ تعديل بيانات الكتاب</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">عنوان الكتاب:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">اسم المؤلف:</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">سنة النشر:</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">السعر (EGP):</label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">التصنيف (النوع):</label>
            <input
              list="genre-list"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full border p-3 rounded"
              placeholder="اختر صنفًا من القائمة أو اكتب صنفًا جديدًا"
            />
            <datalist id="genre-list">
              {availableGenres.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block mb-1 font-medium">الوصف (اختياري):</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border p-3 rounded h-28"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">رابط الصورة (اختياري):</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full border p-3 rounded"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">أو اختر صورة من جهازك:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              className="w-full border p-2 rounded"
            />
          </div>

          {imageFile && (
            <div>
              <img
                src={URL.createObjectURL(imageFile)}
                alt="معاينة الصورة"
                className="max-h-48 mt-2 rounded border"
              />
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="bg-gray-500 cursor-pointer mb-5 text-white px-6 py-2 rounded hover:bg-gray-600 transition"
            >
              ← الرجوع
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 cursor-pointer text-white px-6 py-2 rounded hover:bg-indigo-700 transition mb-5 "
            >
              {loading ? "جاري التحديث..." : "💾 حفظ التعديلات"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
} 