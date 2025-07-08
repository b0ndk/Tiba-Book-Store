"use client";

import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Footer() {
  const [circles, setCircles] = useState([]);

  useEffect(() => {
    // توليد القيم العشوائية مرة واحدة فقط
    const generatedCircles = [...Array(8)].map((_, i) => ({
      width: 30 + Math.random() * 40,
      height: 30 + Math.random() * 40,
      left: Math.random() * 95,
      top: Math.random() * 80,
      animationDelay: i * 0.7
    }));
    setCircles(generatedCircles);
  }, []);

  return (
    <footer className="relative bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white py-6 mt-auto overflow-hidden">
      {/* موجة علوية */}
      <svg className="absolute top-0 left-0 w-full -translate-y-full" height="80" viewBox="0 0 1440 80" fill="none">
        <path d="M0,40 Q360,0 720,40 T1440,40 V80 H0 Z" fill="#fff" opacity="0.08" />
      </svg>
      {/* دوائر متحركة في الخلفية */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {circles.map((circle, i) => (
          <div key={i}
            className="absolute rounded-full bg-white/10 animate-pulse"
            style={{
              width: `${circle.width}px`,
              height: `${circle.height}px`,
              left: `${circle.left}%`,
              top: `${circle.top}%`,
              animationDelay: `${circle.animationDelay}s`
            }}
          />
        ))}
      </div>
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-center md:text-right relative z-10">
        <div className="mb-4 md:mb-0 flex flex-col items-center md:items-start">
          {/* عنوان الفوتر بدون لمعة */}
          <h2 className="text-xl font-bold">مؤسسة طيبة للنشر والتوزيع</h2>
          <p className="text-sm text-gray-200">
            © {new Date().getFullYear()} جميع الحقوق محفوظة
          </p>
        </div>
        <div className="flex flex-col md:items-end text-sm gap-2">
          <div className="flex gap-4 justify-center md:justify-end mt-2">
            {/* أيقونة لوكيشن */}
            <a href="https://www.google.com/maps?q=القاهرة، مصر" target="_blank" rel="noopener noreferrer" className="bg-red-500 hover:bg-red-600 p-3 rounded-full transition text-white text-xl" title="الموقع">
              <FaMapMarkerAlt />
            </a>
            {/* أيقونة إيميل */}
            <a href="mailto:tiba_online@hotmail.com" className="bg-blue-500 hover:bg-blue-600 p-3 rounded-full transition text-white text-xl" title="إيميل">
              <FaEnvelope />
            </a>
            {/* أيقونة واتساب */}
            <a href="https://wa.me/201091848808" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 p-3 rounded-full transition text-white text-xl" title="واتساب">
              <FaWhatsapp />
            </a>
          </div>
          <p className="text-lg">📧 Email : tiba_online@hotmail.com</p>
          <p className="text-lg mt-2">📞 Mobile : 01091848808</p>
        </div>
      </div>
      {/* ستايل لمعة متحركة */}
      <style jsx>{`
        .shine-anim {
          background: linear-gradient(120deg, transparent 0%, #fff 40%, #fff 60%, transparent 100%);
          opacity: 0.5;
          transform: translateX(-100%);
          animation: shine-move 2.5s linear infinite;
        }
        @keyframes shine-move {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </footer>
  );
} 