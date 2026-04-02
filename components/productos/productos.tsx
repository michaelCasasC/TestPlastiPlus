"use client";

import Image from "next/image";

const paginas = [
  "Catalogo 2024 Plastiplus_page-0001.jpg",
  "Catalogo 2024 Plastiplus_page-0002.jpg",
  "Catalogo 2024 Plastiplus_page-0003.jpg",
  "Catalogo 2024 Plastiplus_page-0004.jpg",
  "Catalogo 2024 Plastiplus_page-0005.jpg",
  "Catalogo 2024 Plastiplus_page-0006.jpg",
  "Catalogo 2024 Plastiplus_page-0007.jpg",
  "Catalogo 2024 Plastiplus_page-0008.jpg",
  "Catalogo 2024 Plastiplus_page-0009.jpg",
  "Catalogo 2024 Plastiplus_page-0010.jpg",
  "Catalogo 2024 Plastiplus_page-0011.jpg",
  "Catalogo 2024 Plastiplus_page-0012.jpg",
  "Catalogo 2024 Plastiplus_page-0013.jpg",
  "Catalogo 2024 Plastiplus_page-0014.jpg",
];

export default function Productos() {
  return (
    <section className="relative bg-[#fffdf6] py-16 overflow-hidden">
      {/* Fondo */}
      <div
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundColor: "#fffdf6",
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 animate-fade-in mt-15">
        {/* Botón descargar */}
        <div className="flex justify-center mb-12">
          <a
            href="/images/productos/Catalogo.pdf"
            download
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
          >
            Descargar Catálogo
          </a>
        </div>

        {/* Catálogo */}
        <div className="flex flex-col items-center gap-12">
          {paginas.map((img, i) => (
            <div
              key={i}
              className="relative w-full max-w-4xl shadow-2xl rounded-xl overflow-hidden"
            >
              <Image
                src={`/images/productos/${img}`}
                alt={`Página ${i + 1} del catálogo`}
                width={1200}
                height={1700}
                className="w-full h-auto"
                priority={i < 2}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
