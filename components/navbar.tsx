"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const links = [
  { name: "Inicio", href: "/" },
  { name: "Categorías", href: "/productos" },
  //{ name: "Tienda Digital", href: "/tienda" },
  { name: "La Empresa", href: "/empresa" },
  { name: "Contáctanos", href: "/contactanos" },
  //{ name: "Documentos Electronicos", href: "/documentos" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full  bg-white fixed z-100 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo-plastiplus.svg"
            alt="PlastiPlus"
            width={200}
            height={80}
            priority
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition relative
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

        {/* CTA Button */}
        <Link
          href="/productos"
          className="bg-amber-900 hover:bg-orange-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition"
        >
          Ver Categorías
        </Link>
      </div>
    </header>
  );
}
