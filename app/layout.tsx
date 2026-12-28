import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "./context/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://remesasflowmoney.com"),
  title: "Flow Money - Remesas",
  description: "Envía dinero fácil y rápido",
  openGraph: {
    title: "Flow Money - Envía a Venezuela",
    description: "Envía dinero fácil y rápido",
    url: "/",
    siteName: "Flow Money",
    locale: "es_PE",
    type: "website",
    images: [{ url: "/images/imagen-whatsapp.jpg", width: 1200, height: 630, alt: "Flow Money" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
