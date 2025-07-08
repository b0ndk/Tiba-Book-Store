"use client";
import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { collection, getDocs, deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Settings, Save } from "lucide-react";
import toast from "react-hot-toast";
import Head from "next/head";

export default function Dashboard() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [shippingPrice, setShippingPrice] = useState("15.00");
  const [isLoadingSettings, setIsLoadingSettings] = useState(false);
  const [selectedTab, setSelectedTab] = useState("books");
  const router = useRouter();

  const fetchBooks = async () => {
    const snapshot = await getDocs(collection(db, "books"));
    const booksData = snapshot.docs
      .map((doc) => ({
        firebaseId: doc.id,
        ...doc.data(),
      }))
      .sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds);
    setBooks(booksData);
  };

  const doDelete = async (firebaseId, bookTitle) => {
    try {
      await deleteDoc(doc(db, "books", firebaseId));
      toast.success(`✅ تم حذف الكتاب "${bookTitle}"`);
      fetchBooks();
    } catch (error) {
      console.error(error);
      toast.error("❌ فشل الحذف");
    }
  };

  const handleDelete = (firebaseId, bookTitle) => {
    toast(
      (t) => (
        <div className="flex flex-col space-y-2 text-right">
          <span>هل أنت متأكد أنك تريد حذف الكتاب "{bookTitle}"؟</span>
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
                doDelete(firebaseId, bookTitle);
              }}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 cursor-pointer"
            >
              تأكيد الحذف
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

  // جلب إعدادات سعر الشحن
  const fetchSettings = async () => {
    try {
      const settingsDoc = await getDoc(doc(db, "settings", "shipping"));
      if (settingsDoc.exists()) {
        setShippingPrice(settingsDoc.data().price?.toString() || "15.00");
      }
    } catch (error) {
      console.error("خطأ في جلب الإعدادات:", error);
    }
  };

  // حفظ إعدادات سعر الشحن
  const saveShippingPrice = async () => {
    setIsLoadingSettings(true);
    try {
      const price = parseFloat(shippingPrice);
      if (isNaN(price) || price < 0) {
        toast.error("❌ الرجاء إدخال سعر صحيح");
        setIsLoadingSettings(false);
        return;
      }

      await setDoc(doc(db, "settings", "shipping"), {
        price: price,
        updatedAt: new Date()
      });

      toast.success("✅ تم حفظ سعر الشحن بنجاح");
    } catch (error) {
      console.error("خطأ في حفظ الإعدادات:", error);
      toast.error("❌ فشل حفظ الإعدادات");
    } finally {
      setIsLoadingSettings(false);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchSettings();
  }, []);

  const filteredBooks = books.filter((book) => {
    const lowerSearch = searchTerm.toLowerCase();
    return (
      book.title?.toLowerCase().includes(lowerSearch) ||
      book.year?.toString().includes(searchTerm)
    );
  });

  return (
    <>
      <Head>
        <title>لوحة التحكم | مؤسسة طيبة للنشر والتوزيع</title>
        <meta name="description" content="إدارة الكتب والإعدادات في مؤسسة طيبة للنشر والتوزيع من خلال لوحة التحكم المتقدمة." />
      </Head>
      <div className="container mx-auto px-4 mt-28 font-cairo">
        {/* شريط التنقل */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setSelectedTab("books")}
            className={`px-6 py-2 rounded-t-lg font-bold text-lg transition-all duration-200 border-b-2 ${selectedTab === "books" ? "bg-white text-indigo-700 border-indigo-600 shadow" : "bg-gray-100 text-gray-500 border-transparent hover:bg-gray-200"}`}
          >
            إدارة الكتب
          </button>
          <button
            onClick={() => setSelectedTab("settings")}
            className={`px-6 py-2 rounded-t-lg font-bold text-lg transition-all duration-200 border-b-2 ${selectedTab === "settings" ? "bg-white text-indigo-700 border-indigo-600 shadow" : "bg-gray-100 text-gray-500 border-transparent hover:bg-gray-200"}`}
          >
            إعدادات الموقع
          </button>
        </div>

        {/* إدارة الكتب */}
        {selectedTab === "books" && (
          <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-indigo-700">
          📚 لوحة التحكم - إدارة الكتب
        </h2>
            <div className="flex gap-2">
              <Link
                href="/add-book"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 cursor-pointer flex items-center gap-2 transition"
              >
                ➕ إضافة كتاب
              </Link>
              <button
                onClick={() => router.back()}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 cursor-pointer flex items-center gap-2 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                رجوع
              </button>
            </div>
      </div>

      {/* حقل البحث */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 بحث باسم الكتاب أو سنة النشر..."
          className="w-full md:w-1/2 border border-gray-300 rounded p-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* جدول الكتب */}
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="w-full table-auto text-center border border-gray-200">
          <thead className="bg-indigo-100">
            <tr>
              <th className="p-3">📖 اسم الكتاب</th>
              <th className="p-3">✍️ المؤلف</th>
              <th className="p-3">📅 سنة النشر</th>
              <th className="p-3">💰 السعر</th>
              <th className="p-3">⚙️ الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book, index) => (
                <tr
                  key={`${book.firebaseId}-${index}`}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-2 font-semibold text-indigo-700">{book.title}</td>
                  <td className="p-2">{book.author}</td>
                  <td className="p-2">{book.year}</td>
                  <td className="p-2">{book.price} ج.م</td>
                  <td className="p-2 flex justify-center gap-2">
                    <Link
                      href={`/edit-book/${book.firebaseId}`}
                      className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 transition text-sm cursor-pointer"
                    >
                      ✏️ تعديل
                    </Link>
                    <button
                          onClick={() => handleDelete(book.firebaseId, book.title)}
                      className="bg-red-600 text-white px-3 py-1 cursor-pointer rounded hover:bg-red-700 transition text-sm"
                    >
                      🗑️ حذف
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-6 text-gray-500">
                  لا توجد كتب مطابقة لنتيجة البحث
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
          </>
        )}

        {/* إعدادات الموقع */}
        {selectedTab === "settings" && (
          <div className="mt-4 bg-white rounded-lg shadow-lg p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <Settings className="w-6 h-6 text-indigo-600" />
              <h3 className="text-xl font-bold text-gray-800">⚙️ إعدادات الموقع</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium text-gray-700">سعر الشحن (EGP)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={shippingPrice}
                    onChange={(e) => setShippingPrice(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="أدخل سعر الشحن"
                    min="0"
                    step="0.01"
                  />
                  <button
                    onClick={saveShippingPrice}
                    disabled={isLoadingSettings}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                  >
                    {isLoadingSettings ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        حفظ...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        حفظ
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  سيتم تطبيق هذا السعر على جميع الطلبات في السلة
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-800 mb-2">📊 معلومات سريعة</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• عدد الكتب في الموقع: <span className="font-semibold text-indigo-600">{books.length}</span></p>
                  <p>• سعر الشحن الحالي: <span className="font-semibold text-indigo-600">{shippingPrice} EGP</span></p>
                  <p>• آخر تحديث: <span className="font-semibold text-indigo-600">{new Date().toLocaleDateString('ar-EG')}</span></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
