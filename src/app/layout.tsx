import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // Importamos el Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ingeomega | Prototipo",
  description: "Prototipo de modernización Frontend para Ingeomega",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <Navbar />
        {/* El flex-grow asegura que el contenido empuje el footer hacia abajo */}
        <div className="pt-20 flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}