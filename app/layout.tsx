import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["100", "200", "300", "400", "500", "600"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Mangesh Mahadev | Premium Indian Ethnic Luxury for Men",
    template: "%s | Mangesh Mahadev"
  },
  description: "Experience the pinnacle of Indian ethnic fashion. Handcrafted sherwanis, bandhgalas, and luxury menswear designed for the modern gentleman.",
  keywords: ["Mangesh Mahadev", "luxury ethnic wear", "men's fashion India", "handcrafted sherwani", "designer menswear"],
  authors: [{ name: "Mangesh Mahadev" }],
  creator: "Mangesh Mahadev",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mangeshmahadev.com",
    siteName: "Mangesh Mahadev",
    title: "Mangesh Mahadev | Heritage Luxury Menswear",
    description: "Modern heritage reimagined. Explore our latest collections of luxury Indian ethnic wear for men.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Mangesh Mahadev Luxury Collection" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Mangesh Mahadev | Heritage Luxury Menswear",
    description: "Modern heritage reimagined. Explore our latest collections of luxury Indian ethnic wear for men.",
    images: ["/og-image.jpg"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable} ${playfair.variable}`}>
      <body className="antialiased selection:bg-accent selection:text-background font-sans relative">
        {/* Global Heritage Art Layer */}
        <div className="fixed inset-0 mandala-texture pointer-events-none z-[-1]" />
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <CartDrawer />
          <main className="min-h-screen">
            {children}
          </main>
            <Footer />
            <Toaster 
              position="bottom-right" 
              toastOptions={{
                style: {
                  background: '#4A3728',
                  color: '#FDFCF8',
                  borderRadius: '0',
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em'
                }
              }} 
            />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
