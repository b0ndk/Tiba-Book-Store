"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

// بطاقة تواصل جديدة بشكل أفقي مع أيقونة 3D
function NewContactCard({ icon, title, value, link, color, delay = 0 }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex items-center gap-5 w-full max-w-xl min-h-[90px] rounded-2xl shadow-xl bg-gradient-to-l ${color} text-white px-6 py-4 mb-4 border border-white/20 backdrop-blur-xl hover:scale-[1.03] transition-transform relative overflow-hidden`}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, type: "spring", stiffness: 120, damping: 14 }}
      style={{ textDecoration: 'none', boxShadow: '0 4px 24px 0 #0002' }}
    >
      <motion.div
        className="flex items-center justify-center w-16 h-16 rounded-xl bg-white/30 shadow-lg text-white text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all"
        whileHover={{ rotate: [0, 10, -10, 0], scale: 1.18 }}
        transition={{ type: "spring", stiffness: 200, damping: 8 }}
      >
        {icon}
      </motion.div>
      <div className="flex flex-col flex-1">
        <span className="font-bold text-lg mb-1 text-white drop-shadow font-playpen">{title}</span>
        <span className="text-base text-white/90 break-all font-playpen">{value}</span>
      </div>
      <span className="absolute right-4 top-4 text-xs bg-white/20 px-2 py-1 rounded-full font-bold tracking-widest font-playpen">تواصل</span>
    </motion.a>
  );
}

// نموذج تواصل جديد عصري
function NewContactForm({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
      onClose();
    }, 1800);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative bg-gradient-to-br from-[#203a43] to-[#7f6fff] rounded-3xl p-10 shadow-2xl min-w-[350px] w-full max-w-md flex flex-col items-center border border-white/20 overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <button
              onClick={onClose}
              className="absolute top-3 left-3 text-white/80 hover:text-white text-xl font-bold px-2 py-1 rounded"
              aria-label="إغلاق"
            >
              ×
            </button>
            {sent ? (
              <motion.div
                className="flex flex-col items-center justify-center min-h-[200px]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="text-2xl font-bold text-white mb-2 font-playpen">تم الإرسال بنجاح!</span>
                <span className="text-white/80 font-playpen">سعداء بتواصلك معنا</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 z-10">
                <h2 className="text-2xl font-bold text-white mb-2 text-center font-playpen">راسلنا</h2>
                <input
                  type="text"
                  name="name"
                  placeholder="اسمك"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="rounded-lg px-4 py-2 bg-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#7f6fff]/60 font-playpen"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="بريدك الإلكتروني"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="rounded-lg px-4 py-2 bg-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#7f6fff]/60 font-playpen"
                />
                <textarea
                  name="message"
                  placeholder="رسالتك"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="rounded-lg px-4 py-2 bg-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#7f6fff]/60 resize-none font-playpen"
                />
                <button
                  type="submit"
                  className="mt-2 rounded-lg px-6 py-2 bg-gradient-to-r from-[#7f6fff] to-[#fbc2eb] text-white font-bold shadow-lg hover:scale-105 transition font-playpen"
                >
                  إرسال
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ContactUs() {
  const [showModal, setShowModal] = useState(false);
  // فقاعات خلفية جديدة بألوان متناسقة مع المشروع
  const bubbles = Array.from({ length: 12 }, (_, i) => ({
    left: Math.random() * 95 + '%',
    size: Math.random() * 40 + 30,
    delay: Math.random() * 8,
    duration: Math.random() * 10 + 10,
    opacity: Math.random() * 0.25 + 0.12,
    blur: Math.random() > 0.5 ? 'blur-2xl' : 'blur-3xl',
    color: [
      'from-[#7f6fff] to-[#2563eb]', // بنفسجي إلى أزرق
      'from-[#6fffd6] to-[#2c5364]', // تركواز إلى أزرق داكن
      'from-[#203a43] to-[#7f6fff]'  // أزرق رمادي إلى بنفسجي
    ][i % 3],
  }));
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-2 py-8 font-playpen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">
      {/* خلفية فقاعات متحركة + موجة */}
      <div className="absolute inset-0 -z-20 w-full h-full overflow-hidden">
        {bubbles.map((b, i) => (
          <motion.div
            key={i}
            className={`absolute ${b.blur} rounded-full bg-gradient-to-br ${b.color}`}
            style={{
              left: b.left,
              bottom: -b.size,
              width: b.size,
              height: b.size,
              opacity: b.opacity,
              zIndex: 0,
            }}
            animate={{
              y: [0, -window.innerHeight * 0.7],
              opacity: [b.opacity, 0.1, b.opacity],
            }}
            transition={{
              repeat: Infinity,
              duration: b.duration,
              delay: b.delay,
              ease: "easeInOut",
            }}
          />
        ))}
        {/* موجة سفلية */}
        <svg className="w-full h-full absolute bottom-0 left-0" viewBox="0 0 1440 320" fill="none">
          <path d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,154.7C672,160,768,192,864,197.3C960,203,1056,181,1152,154.7C1248,128,1344,96,1392,80L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#fff" opacity="0.08" />
        </svg>
      </div>
      {/* عنوان جديد */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring", stiffness: 80 }}
        className="text-4xl md:text-5xl font-black text-white drop-shadow-lg mb-8 mt-8 text-center"
        style={{ letterSpacing: 1 }}
      >
        تواصل معنا
      </motion.h1>
      {/* وصف قصير */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-lg text-white/80 mb-10 text-center max-w-xl"
      >
        نحن هنا دائمًا لخدمتك! اختر وسيلة التواصل المفضلة أو أرسل لنا رسالة مباشرة وسيتم الرد عليك في أقرب وقت.
      </motion.p>
      {/* بطاقات تواصل جديدة بألوان متناسقة */}
      <div className="flex flex-col items-center w-full max-w-xl mb-10">
        <NewContactCard
          icon={<Mail size={32} />}
          title="البريد الإلكتروني"
          value="tiba_online@hotmail.com"
          link="mailto:tiba_online@hotmail.com"
          color="from-[#7f6fff] to-[#2563eb]"
          delay={0.1}
        />
        <NewContactCard
          icon={<Phone size={32} />}
          title="رقم الهاتف"
          value="+201091848808"
          link="tel:+201091848808"
          color="from-[#6fffd6] to-[#2c5364]"
          delay={0.25}
        />
        <NewContactCard
          icon={<MapPin size={32} />}
          title="العنوان"
          value="القاهرة، مصر"
          link="https://maps.app.goo.gl/5y2qmNaMHLQUMkKT7?g_st=ipc"
          color="from-[#203a43] to-[#7f6fff]"
          delay={0.4}
        />
      </div>
      {/* تم حذف زر أرسل رسالة والمودال */}
    </section>
  );
} 