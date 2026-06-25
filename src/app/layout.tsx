import "./globals.css";
import "../styles/sigma-styles.css";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import favicon from "@/src/assets/icons/sigma logo 1.png";
import type { Metadata } from "next";

import { Poppins } from "next/font/google";

export const metadata: Metadata = {
  title: "Sigma Digitec",
  description: "Sigma Digitec Website",
  icons: {
    icon: favicon.src,
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}