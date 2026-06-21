"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

const links = [
  { href: "/tutores", label: "Tutores" },
  { href: "/materiales", label: "Materiales" },
  { href: "/sesion", label: "Sesión Demo" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-poppins font-bold text-xl text-[var(--color-ink)]">
          Estudiando <span className="text-[var(--color-primary)]">Juntos</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/registro" className={`hidden md:inline-block ${buttonClasses("primary", "sm")}`}>
          Registrarse
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="md:hidden text-[var(--color-ink)] p-2 -mr-2"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-nav" className="md:hidden flex flex-col gap-4 px-6 pb-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors py-1.5"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/registro"
            onClick={() => setIsMenuOpen(false)}
            className={`block text-center ${buttonClasses("primary", "sm", "w-full")}`}
          >
            Registrarse
          </Link>
        </nav>
      )}
    </header>
  );
}
