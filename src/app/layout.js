import "./globals.css";
import { AuthProvider } from "../contexts/AuthContext";
import { BookProvider } from "../contexts/BookContext";
import { AboutProvider } from "../contexts/AboutContext";
import { ContactProvider } from "../contexts/ContactContext";
import { UserProvider } from "../contexts/UserContext";
import { CartProvider } from "../contexts/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Toaster } from "react-hot-toast";
import Head from "next/head";
import AuthModals from "../components/AuthModals";
import Image from "next/image";

export const metadata = {
  title: "مؤسسة طيبة للنشر والتوزيع",
  description: "اكتشف عالم الكتب مع مؤسسة طيبة للنشر والتوزيع",
  keywords: "كتب، مكتبة، نشر، توزيع، قراءة، أدب، تعليم",
  authors: [{ name: "مؤسسة طيبة للنشر والتوزيع" }],
  robots: "index, follow",
  openGraph: {
    title: "مؤسسة طيبة للنشر والتوزيع",
    description: "اكتشف عالم الكتب مع مؤسسة طيبة للنشر والتوزيع",
    type: "website",
    locale: "ar_AR",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="google-site-verification" content="vtbpXv12l5AxtFiSUJDNMn02ykfZFqOWbZzVTkTsvg0" />
        <link rel="icon" type="image/png" href="/assets/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://upload.wikimedia.org" />
        
        {/* تحسين تحميل الخطوط */}
        <link 
          href="https://fonts.bunny.net/css?family=playpen-sans-arabic:100,200,300,400,500,600,700,800&display=swap" 
          rel="stylesheet"
        />
        
        {/* Preload الصور المهمة */}
        <link rel="preload" as="image" href="/assets/logo.png" />
        <link rel="preload" as="image" href="/no-image.jpg" />
      </head>
      <body className="font-playpen">
        <UserProvider>
          <AuthProvider>
            <CartProvider>
              <BookProvider>
                <AboutProvider>
                  <ContactProvider>
                    <div className="flex flex-col min-h-screen bg-transparent">
                      <Navbar />
                      <Toaster position="top-center" reverseOrder={false} />
                      <main className="flex-1">{children}</main>
                      <Footer />

                      {/* زر واتساب ثابت في أسفل اليسار */}
                      <a
                        href="https://wa.me/201091848808"
                        className="fixed bottom-4 left-4 bg-green-500 p-3 rounded-full shadow-lg animate-bounce z-50"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="تواصل عبر واتساب"
                      >
                        <Image
                          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                          alt="واتساب"
                          width={24}
                          height={24}
                          className="w-6 h-6"
                        />
                      </a>
                    </div>
                    
                    {/* Global Login/Signup Modals */}
                    <AuthModals />
                  </ContactProvider>
                </AboutProvider>
              </BookProvider>
            </CartProvider>
          </AuthProvider>
        </UserProvider>
      </body>
    </html>
  );
}
