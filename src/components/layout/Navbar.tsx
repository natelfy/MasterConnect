"use client"; // Obligatoire car on utilise des hooks (useState, usePathname)

import React from 'react';
import Link from 'next/link'; // Changement ici
import { usePathname } from 'next/navigation'; // Changement ici
import { GraduationCap, LogIn, Menu, X, Bell, LogOut, User } from 'lucide-react';
import { clsx } from 'clsx';

// Pour l'instant, on simule l'Auth sans le contexte complexe
export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);
  
  // Simulation d'un utilisateur connecté (à modifier plus tard)
  const user = { name: "Ayman", role: "STUDENT", avatar: null }; 

  const links = React.useMemo(() => {
    if (!user) return [{ name: 'Accueil', path: '/' }, { name: 'Démarches', path: '/process' }];
    
    switch (user.role) {
      case 'STUDENT': return [{ name: 'Tableau de bord', path: '/student' }, { name: 'Mes vœux', path: '/student/wishes' }];
      case 'ADMIN': return [{ name: 'Vue d\'ensemble', path: '/admin' }];
      default: return [];
    }
  }, [user]);

  return (
    // ... garde le reste de ton code de Navbar.tsx, 
    // remplace juste "location.pathname" par "pathname" dans le code
    <nav className="bg-[#0f172a] text-white shadow-lg sticky top-0 z-50 border-b border-blue-900/50">
       {/* ... reste du code identique ... */}
    </nav>
  );
}