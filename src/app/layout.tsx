import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Anys Cake Shop | Bespoke Cakes in Dhaka",
  description: "Premium custom cakes, pastries, and desserts in Dhaka. Order online for birthdays, weddings, and all occasions.",
  keywords: "cake, bakery, Dhaka, custom cake, birthday cake, wedding cake, cupcakes, pastries",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#E91E63',
              color: '#fff',
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
