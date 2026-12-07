import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AbrantepaProvider } from "@/context/AbrantepaContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LightboxModal } from "@/components/LightboxModal";
import { CheckoutModal } from "@/components/CheckoutModal";
import { SavedDrawer } from "@/components/SavedDrawer";
import { FloatingBar } from "@/components/FloatingBar";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "ABRANTÉPA — Living Wallpapers, 4K Footage & Moments by Simiel Adjei",
  description:
    "Bring the quiet beauty of the earth into your screens, walls, and creative projects. Curated 4K/5K wallpapers, 4K/60fps stock footage, and living moments captured on DJI Mini 5 Pro & Pocket 4P by Simiel Adjei at abrantepa.com.",
  openGraph: {
    title: "ABRANTÉPA — Living Wallpapers, 4K Footage & Moments by Simiel Adjei",
    description:
      "Real light from the sky and the street. Curated 4K wallpapers, royalty-free 4K footage, and fine-art moments from abrantepa.com.",
    url: "https://abrantepa.com",
    siteName: "ABRANTÉPA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <AbrantepaProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingBar />
          <LightboxModal />
          <CheckoutModal />
          <SavedDrawer />
        </AbrantepaProvider>
      </body>
    </html>
  );
}
