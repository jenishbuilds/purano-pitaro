import type { Metadata } from "next";
import { IM_Fell_English, IM_Fell_English_SC, Cinzel, EB_Garamond, Italianno } from "next/font/google";
import "./globals.css";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fell = IM_Fell_English({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-fell" });
const fellSc = IM_Fell_English_SC({ subsets: ["latin"], weight: ["400"], variable: "--font-fell-sc" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cinzel" });
const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-garamond" });
const italianno = Italianno({ subsets: ["latin"], weight: ["400"], variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Purano Pitaro | Antique German Silver, Brass & Pots",
  description: "Curated collection of antique German silver, brass, and clay pots.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fell.variable} ${fellSc.variable} ${cinzel.variable} ${garamond.variable} ${italianno.variable} antialiased flex min-h-screen flex-col bg-paper`}>
        <Loader />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}