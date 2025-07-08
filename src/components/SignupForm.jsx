import { useState } from "react";
import { auth } from "../firebase/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { Mail, Lock, User, Loader2 } from "lucide-react";

export default function SignupForm({ onSuccess, onClose, onLoginClick }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== repassword) {
      return setError("كلمة السر غير متطابقة");
    }

    setLoading(true);
    try {
      // 1️⃣ إنشاء الحساب
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2️⃣ تحديث الاسم المعروض
      await updateProfile(user, { displayName: name });

      // 3️⃣ حفظ بيانات المستخدم في Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: name,
        email: email,
        role: "user", // أو "admin" لو بتحطه يدويًا لبعض الأشخاص
        createdAt: new Date()
      });
      console.log("Document created with ID:", user.uid);

      // 4️⃣ استدعاء onSuccess إذا كان موجود
      if (onSuccess) onSuccess(user);
      if (onClose) onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md animate-slide-up">
      <h2 className="text-3xl font-extrabold mb-8 text-center text-indigo-700 tracking-tight animate-fade-in-delay">إنشاء حساب</h2>
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm text-center animate-shake">{error}</div>}
      <form onSubmit={handleSignup} className="space-y-6 text-right">
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400"><User size={18} /></span>
          <input
            type="text"
            placeholder="الاسم"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition-all duration-300 shadow-sm bg-white/80 backdrop-blur-sm"
            required
            autoComplete="name"
          />
        </div>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400"><Mail size={18} /></span>
          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition-all duration-300 shadow-sm bg-white/80 backdrop-blur-sm"
            required
            autoComplete="username"
          />
        </div>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400"><Lock size={18} /></span>
          <input
            type="password"
            placeholder="كلمة السر"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition-all duration-300 shadow-sm bg-white/80 backdrop-blur-sm"
            required
            autoComplete="new-password"
          />
        </div>
        <div className="relative">
          <span className="absolute left-3 top-3 text-gray-400"><Lock size={18} /></span>
          <input
            type="password"
            placeholder="تأكيد كلمة السر"
            value={repassword}
            onChange={(e) => setRepassword(e.target.value)}
            className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 transition-all duration-300 shadow-sm bg-white/80 backdrop-blur-sm"
            required
            autoComplete="new-password"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed animate-bounce-once transform hover:scale-105"
        >
          {loading ? <Loader2 className="animate-spin" size={22} /> : null}
          تسجيل
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600 animate-fade-in-delay">
        <button
          type="button"
          onClick={onLoginClick}
          className="text-indigo-600 hover:underline font-semibold focus:outline-none cursor-pointer"
        >
          تسجيل الدخول
        </button>
        {" "}لديك حساب بالفعل؟
      </p>
      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 1s ease; }
        @keyframes fade-in-delay {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-delay { animation: fade-in-delay 1.2s 0.2s both; }
        @keyframes slide-up {
          from { transform: translateY(60px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.8s cubic-bezier(.4,2,.6,1) both; }
        @keyframes shake {
          10%, 90% { transform: translateX(-2px); }
          20%, 80% { transform: translateX(4px); }
          30%, 50%, 70% { transform: translateX(-8px); }
          40%, 60% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.5s; }
        @keyframes bounce-once {
          0% { transform: scale(1); }
          30% { transform: scale(1.08); }
          60% { transform: scale(0.97); }
          100% { transform: scale(1); }
        }
        .animate-bounce-once:active { animation: bounce-once 0.4s; }
      `}</style>
    </div>
  );
} 