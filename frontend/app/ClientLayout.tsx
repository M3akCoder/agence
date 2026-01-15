"use client";

import { useEffect, useState, ReactNode } from "react";
import Navbar from "./Compononts/navbar";
import Footer from "./Compononts/footer";
import SplashScreen from "./Compononts/SplashScreen";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // مدة الأنيميشن 2 ثواني

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && <SplashScreen />}
      {!loading && (
        <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-700 text-white min-h-screen">
          <Navbar />
          {children}
          <Footer />
        </div>
      )}
    </>
  );
}
