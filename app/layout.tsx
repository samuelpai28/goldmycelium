import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Notification from "@/components/Notification";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gold Mycelium - Hongos Medicinales y Gourmet",
  description: "Especialistas en hongos medicinales y gourmet de la más alta calidad. Melena de León, Orellanas, Shiitake y más.",
  icons: {
    icon: "/media/logos/logoleon.png",
    apple: "/media/logos/logoleon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartDrawer />
        <Notification />
        <WhatsAppButton />
      </body>
    </html>
  );
}
