import type { Metadata } from "next";
import { ProductProvider } from "@/contexts/ProductContext";

import { inter } from "@/lib/fonts";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";


export const metadata: Metadata = {
  title: "OAK 4 D - Edge AI Stereo Vision Camera",
  description: "The most advanced edge AI depth camera from Luxonis",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <ProductProvider>
        <body className={inter.className}>
          <Header />
          {children}
          <Footer/>
        </body>
      </ProductProvider>
    </html>
  );
}