import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  title: "M3akCoder | Agence Digitale",
  description: "Développement de sites web, applications mobiles et SEO.",
  icons: {
    icon: "/images/M3akCoder.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 text-gray-800">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
