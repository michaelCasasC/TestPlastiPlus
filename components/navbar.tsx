"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Inicio", href: "/" },
  { name: "Productos", href: "/productos" },
  { name: "La Empresa", href: "/empresa" },
  { name: "Contáctanos", href: "/contactanos" },
  { name: "Documentos Electrónicos", href: "/documentos" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="w-full bg-white fixed top-0 left-0 z-[100] shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <Image
              src="/images/logo-plastiplus.svg"
              alt="PlastiPlus"
              width={220}
              height={88}
              className="w-44 md:w-52 lg:w-50 h-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition relative whitespace-nowrap
                  ${active ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}`}
                >
                  {link.name}

                  {active && (
                    <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-orange-500"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/tienda"
              className="bg-amber-900 hover:bg-orange-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition"
            >
              Tienda Digital
            </Link>
          </div>

          {/* Mobile Menu Toggle - Button on top of everything inside header */}
          <button
            type="button"
            className="lg:hidden relative z-[600] p-2 text-gray-700 hover:text-orange-500 focus:outline-none cursor-pointer"
            onClick={toggleMenu}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar & Overlay - Outside Header for better z-index handling */}
      <div
        className={`fixed inset-0 bg-black/50 lg:hidden transition-opacity duration-300 z-[120] ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white lg:hidden transition-transform duration-300 z-[130] shadow-xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          <div className="flex items-center justify-between mb-10">
            <span className="font-bold text-xl text-gray-900">Menú</span>
            <button
              type="button"
              onClick={toggleMenu}
              className="p-2 text-gray-700 hover:text-orange-500 cursor-pointer"
              aria-label="Cerrar menú"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col gap-6">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={toggleMenu}
                  className={`text-lg font-medium transition
                  ${active ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-10 border-t border-gray-100">
            <Link
              href="/tienda"
              onClick={toggleMenu}
              className="block w-full text-center bg-amber-900 hover:bg-orange-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              Tienda Digital
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
