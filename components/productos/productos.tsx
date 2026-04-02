"use client";

import { useState, useEffect } from "react";

export default function Productos() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative bg-[#fffdf6] overflow-hidden">
      {/* Fondo */}
      <div
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundColor: "#fffdf6",
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      <div className="relative z-10 animate-fade-in">
        {/* Botón flotante */}
        <div
          className={`fixed bottom-6 right-6 md:left-6 md:top-1/2 md:-translate-y-1/2 md:bottom-auto z-20 transition-all duration-500 ${
            isScrolled ? "opacity-40 hover:opacity-100" : "opacity-100"
          }`}
        >
          <a
            href="/images/productos/Catalogo.pdf"
            download
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className="bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center rounded-full px-4 py-3 md:overflow-hidden"
            style={{
              width: hover ? "190px" : "56px",
              height: "56px",
            }}
          >
            {/* Icono */}
            <svg
              className="w-6 h-6 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>

            {/* Texto */}
            <span
              className={`ml-3 font-semibold whitespace-nowrap transition-opacity duration-300 ${
                hover ? "opacity-100" : "opacity-0 md:block"
              }`}
            >
              Descargar PDF
            </span>
          </a>
        </div>

        {/* PDF */}
        <div className="w-full">
          <div className="relative w-full bg-gray-100 min-h-screen">
            <embed
              src="/images/productos/Catalogo.pdf"
              type="application/pdf"
              className="w-full h-[100dvh]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
