"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";
import { useEffect } from "react";

export default function PrivateRoute({ children }) {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (currentUser === null) {
      router.push("/login");
    }
  }, [currentUser, router]);

  if (currentUser === null) {
    return <div className="text-center mt-20 text-lg">🔄 جاري التحقق...</div>;
  }

  return currentUser ? children : null;
} 