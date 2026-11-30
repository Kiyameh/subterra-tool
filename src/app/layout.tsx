import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Subterra",
  description:
    "Herramienta de base de datos para un club de espeleología. Un despliegue, un club.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={cn("dark font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
