// src/app/layout.tsx

import type { Metadata } from "next";
import { Poppins } from "next/font/google"; // Import Poppins font with weight
import "../styles/globals.css";

// Initialize Poppins font with weight 400 (regular)
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: "400",  // You can choose different weights as needed
});

export const metadata: Metadata = {
  title: "AI Math Problem Generator",
  description: "standalone prototype that uses AI to generate math word problems and saves the results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
