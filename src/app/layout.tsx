import type { Metadata } from "next";
import { Inter } from "next/font-awesome"; // Ou la police par défaut
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar"; // Vérifie bien le chemin

export const metadata: Metadata = {
  title: "MasterConnect - Université Paris Cité",
  description: "Plateforme d'attribution de projets TER",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <Navbar /> {/* Elle sera visible partout */}
        {children}
      </body>
    </html>
  );
}