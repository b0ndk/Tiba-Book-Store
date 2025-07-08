"use client";

import {
  Menu, X, LogIn, UserPlus, LogOut, ShoppingBag
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";

import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, openLoginModal, openSignupModal, logout } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { cartCount } = useCart();

  const isHome = pathname === "/";

  // Handle window-dependent logic after mount
  useEffect(() => {
    setMounted(true);
    setIsDesktop(window.innerWidth >= 768);
    
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (user) {
      setIsAdmin(user.role === "admin");
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
    router.push("/");
    }
  };

  const handleMobileLinkClick = () => setMobileOpen(false);

  // Scroll to top on link click
  const handleNavLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    handleMobileLinkClick();
  };

  // كلاس الخلفية للنافبار العادي
  const scrolledClass = mounted && isHome && isDesktop
    ? scrolled
      ? "py-3 backdrop-blur-md"
      : "py-4"
    : "py-3 backdrop-blur-md";

  // كلاس الروابط الرئيسية
  const linkClass = (path) => {
    const isActive = pathname === path;
    const isMainLink = ["/", "/books", "/genres", "/contact"].includes(path);
    const isHeroTransparent = mounted && isHome && isDesktop && !scrolled;
    return (
      "relative flex items-center gap-1 transition-all duration-300 after:absolute after:-bottom-1 after:right-0 after:h-0.5 after:transition-all after:duration-300 " +
      (isActive
        ? isHeroTransparent
          ? "after:w-full font-semibold text-white after:bg-white"
          : "after:w-full font-semibold text-blue-600 after:bg-blue-600"
        : isMainLink
        ? isHeroTransparent
          ? "text-white hover:text-blue-100 after:bg-white after:w-0 hover:after:w-full"
          : "text-black hover:text-blue-600 after:bg-blue-600 after:w-0 hover:after:w-full"
        : "text-gray-800 hover:text-blue-600 after:bg-blue-600 after:w-0 hover:after:w-full")
    );
  };

  // تعديل navLinks ليكون الترتيب: تسجيل الخروج، لوحة التحكم، تواصل معنا، التصنيفات، الكتب، الرئيسية
  const navLinks = (
    <>
      {user ? (
        <li>
          <button
            onClick={handleLogout}
            className="flex cursor-pointer items-center gap-1 px-3 py-1.5 rounded-xl bg-red-600 text-white hover:bg-red-700 transition font-semibold"
          >
            تسجيل الخروج <LogOut size={18} />
          </button>
        </li>
      ) : (
        <>
          <li>
            <button
              onClick={openSignupModal}
              className="flex items-center cursor-pointer gap-1 px-3 py-1.5 rounded-xl bg-green-600 text-white hover:bg-green-700 transition font-semibold"
            >
              إنشاء حساب <UserPlus size={18} />
            </button>
          </li>
          <li>
            <button
              onClick={openLoginModal}
              className="flex cursor-pointer items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition font-semibold"
            >
              تسجيل الدخول <LogIn size={18} />
            </button>
          </li>
        </>
      )}
      {isAdmin && (
        <li>
          <button
            onClick={() => {
              handleNavLinkClick();
              router.push("/dashboard");
            }}
            className="flex cursor-pointer items-center gap-1 px-3 py-1.5 rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition font-semibold"
          >
            لوحة التحكم <Image src="/assets/data.png" alt="لوحة التحكم" width={20} height={20} className="w-5 h-5 inline-block ml-1" />
          </button>
        </li>
      )}
      <li>
        <Link href="/contact" onClick={handleNavLinkClick} className={linkClass("/contact")}>تواصل معنا <span className="w-5 h-5 inline-block ml-1">📞</span></Link>
      </li>
      <li>
        <Link href="/genres" onClick={handleNavLinkClick} className={linkClass("/genres")}>التصنيفات <Image src="/assets/app.png" alt="التصنيفات" width={20} height={20} className="w-5 h-5 inline-block ml-1" /></Link>
      </li>
      <li>
        <Link href="/books" onClick={handleNavLinkClick} className={linkClass("/books")}>الكتب <Image src="/assets/books.png" alt="الكتب" width={20} height={20} className="w-5 h-5 inline-block ml-1" /></Link>
      </li>
      <li>
        <Link href="/" onClick={handleNavLinkClick} className={linkClass("/")}>الرئيسية <Image src="/assets/house_2.png" alt="الرئيسية" width={20} height={20} className="w-5 h-5 inline-block ml-1" /></Link>
      </li>
    </>
  );

  // قائمة الروابط للموبايل مع ترتيب معكوس
  const mobileNavLinks = (
    <>
      <li>
        <Link href="/" onClick={handleNavLinkClick} className={linkClass("/")}>
          الرئيسية <Image src="/assets/house_2.png" alt="الرئيسية" width={20} height={20} className="w-5 h-5 inline-block ml-1" />
        </Link>
      </li>
      <li>
        <Link href="/books" onClick={handleNavLinkClick} className={linkClass("/books")}>
          الكتب <Image src="/assets/books.png" alt="الكتب" width={20} height={20} className="w-5 h-5 inline-block ml-1" />
        </Link>
      </li>
      <li>
        <Link href="/genres" onClick={handleNavLinkClick} className={linkClass("/genres")}>
          التصنيفات <Image src="/assets/app.png" alt="التصنيفات" width={20} height={20} className="w-5 h-5 inline-block ml-1" />
        </Link>
      </li>
      <li>
        <Link href="/contact" onClick={handleNavLinkClick} className={linkClass("/contact")}>
          تواصل معنا <span className="w-5 h-5 inline-block ml-1">📞</span>
        </Link>
      </li>

      {isAdmin && (
        <li>
          <button
            onClick={() => {
              handleNavLinkClick();
              router.push("/dashboard");
            }}
            className="flex cursor-pointer items-center gap-1 px-3 py-1.5 rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition font-semibold"
          >
            لوحة التحكم <Image src="/assets/data.png" alt="لوحة التحكم" width={20} height={20} className="w-5 h-5 inline-block ml-1" />
          </button>
        </li>
      )}

      {user ? (
        <li>
          <button
            onClick={handleLogout}
            className="flex cursor-pointer items-center gap-1 px-3 py-1.5 rounded-xl bg-red-600 text-white hover:bg-red-700 transition font-semibold"
          >
            تسجيل الخروج <LogOut size={18} />
          </button>
        </li>
      ) : (
        <>
          <li>
            <button
              onClick={openLoginModal}
              className="flex cursor-pointer items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition font-semibold"
            >
              تسجيل الدخول <LogIn size={18} />
            </button>
          </li>
          <li>
            <button
              onClick={openSignupModal}
              className="flex items-center cursor-pointer gap-1 px-3 py-1.5 rounded-xl bg-green-600 text-white hover:bg-green-700 transition font-semibold"
            >
              إنشاء حساب <UserPlus size={18} />
            </button>
          </li>
        </>
      )}
    </>
  );

  const brandColorClass = mounted && isHome
    ? scrolled
      ? "text-indigo-700"
      : "text-white"
    : "text-indigo-700";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolledClass} ${
        mounted && isHome && isDesktop && !scrolled 
          ? "bg-transparent" 
          : "bg-white/90 shadow-md"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo - Left Side */}
        <Link
          href="/"
          onClick={handleMobileLinkClick}
          className={`text-2xl font-bold tracking-wide flex items-center gap-2 transition-colors duration-300 leading-tight ${mounted && isDesktop ? brandColorClass : "text-indigo-700"}`}
        >
           <span>مؤسسة طيبة</span>
           <Image 
             src="/assets/logo.png" 
             alt="لوحة التحكم" 
             width={20}
             height={20}
             className="w-5 inline-block" 
           />
        </Link>
        {/* Navigation + Cart - Right Side */}
        <div className="flex items-center gap-4">
          <ul className="hidden xl:flex gap-6 text-lg items-center list-none flex-row-reverse">
            {navLinks}
          </ul>
          <Link href="/cart" className="relative group hidden xl:block">
            <div className="relative p-2 rounded-full hover:bg-indigo-50 transition-all duration-200 hover:scale-110">
              <ShoppingBag 
                className={`w-6 h-6 transition-all duration-200 ${
                  mounted && isHome && isDesktop && !scrolled 
                    ? "text-white group-hover:text-indigo-200" 
                    : "text-indigo-600 group-hover:text-indigo-700"
                }`} 
              />
              {/* Cart Counter Badge */}
              {cartCount > 0 && (
                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-cart-pulse">
                  {cartCount > 99 ? '99+' : cartCount}
                </div>
              )}
            </div>
          </Link>
        </div>
        {/* Mobile Menu Button - Left Side */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`xl:hidden transition-transform duration-300 ml-4 ${mounted && isDesktop ? brandColorClass : "text-indigo-700"}`}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileOpen && (
        <>
          {/* Overlay خلف القائمة لإغلاقها عند الضغط خارجها (يبدأ من أسفل النافبار) */}
          <div
            className="fixed left-0 right-0 top-16 bottom-0 z-40 bg-black/30 backdrop-blur-sm animate-fade"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="xl:hidden fixed top-16 right-0 h-[calc(100vh-64px)] w-80 bg-gradient-to-br from-white/80 via-indigo-50/80 to-blue-100/80 backdrop-blur-2xl shadow-2xl z-50 animate-slide-right border-l border-indigo-100 rounded-bl-3xl flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* لوجو أعلى القائمة */}
            <div className="flex flex-col items-center justify-center py-7 mb-2 border-b border-indigo-100">
              <Image 
                src="/assets/logo.png" 
                alt="مؤسسة طيبة" 
                width={48}
                height={48}
                className="w-12 h-12 mb-2 animate-float" 
              />
              <span className="text-xl font-bold text-indigo-700 tracking-wide">مؤسسة طيبة</span>
            </div>
            <ul className="flex flex-col gap-5 p-6 text-lg">
              {/* روابط رئيسية */}
              {mobileNavLinks}
              {/* فاصل */}
              <li className="my-2"><hr className="border-t border-indigo-200" /></li>
              {/* Mobile Cart Link - Bottom */}
              <li>
                <Link href="/cart" onClick={handleMobileLinkClick} className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-indigo-100 transition-all duration-200 shadow-sm group">
                  <div className="relative">
                    <ShoppingBag className="w-7 h-7 text-indigo-600 group-hover:scale-110 group-hover:text-indigo-800 transition-transform duration-200" />
                    {cartCount > 0 && (
                      <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-cart-pulse">
                        {cartCount > 99 ? '99+' : cartCount}
                      </div>
                    )}
                  </div>
                  <span className="text-indigo-800 font-semibold">سلة المشتريات</span>
                </Link>
              </li>
            </ul>
          </div>
        </>
      )}
    </nav>
  );
} 