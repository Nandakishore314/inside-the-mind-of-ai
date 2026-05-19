import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Inside the Mind of an AI",
  description: "An immersive spatial storytelling experience exploring artificial consciousness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#050505] text-white overflow-x-hidden w-screen min-h-screen`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
