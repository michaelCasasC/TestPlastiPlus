import Navbar from "@/components/navbar";
import Image from "next/image";
import Link from "next/link";
import { Features } from "@/components/inicio/content";
import { Catalog } from "@/components/inicio/content";
import AboutSection from "@/components/inicio/content";
import AsesoresDeVentas from "@/components/inicio/telefonos";
import Contactanos from "@/components/inicio/contactanos";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <div className="relative w-full min-h-[600px] md:h-[700px] overflow-hidden mt-20 flex items-center">
        {/* Imagen fondo con zoom suave */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/Productos.png"
            alt="PlastiPlus - Soluciones en Plásticos"
            fill
            priority
            className="object-cover opacity-90 animate-subtle-zoom"
          />
        </div>

        {/* Capas de degradado decorativas */}
        <div
          className="absolute inset-0 z-10 opacity-80 md:opacity-100"
          style={{
            background: "linear-gradient(to top, #FFE7C6 0%, #FBF9F8 100%)",
            clipPath: "polygon(0 0, 0 100%, 100% 100%)",
          }}
        />
        <div
          className="absolute inset-0 z-20 opacity-70 md:opacity-100"
          style={{
            background: "linear-gradient(135deg, white 0%, rgba(255,255,255,0.5) 60%)",
            clipPath: "polygon(0 0, 100% 0, 100% 100%)",
          }}
        />
        <div
          className="absolute inset-0 bg-white opacity-20 md:opacity-35 z-30"
          style={{
            clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          }}
        />

        {/* Contenido Hero */}
        <div className="relative z-40 max-w-7xl mx-auto px-6 md:px-12 w-full pt-10 md:pt-0">
          <div className="flex flex-col gap-8 md:gap-10 max-w-3xl">
            {/* Tag superior */}
            <div className="inline-flex items-center justify-center rounded-full bg-orange-100 px-4 py-1 w-fit animate-fade-in-down">
              <p className="text-xs md:text-sm font-bold text-orange-600 tracking-wider">
                FABRICACIÓN Y DISTRIBUCIÓN
              </p>
            </div>

            {/* Títulos principales */}
            <div className="animate-fade-in-left space-y-[-0.5rem]">
              <h1 className="font-bold text-5xl md:text-6xl lg:text-8xl text-gray-900 leading-[1.1]">
                Productos
              </h1>
              <h1 className="font-extralight text-2xl md:text-6xl lg:text-5xl text-gray-700 leading-[1.1]">
                que hacen tu vida
              </h1>
              <h1 className="font-bold text-5xl md:text-6xl lg:text-8xl text-orange-500 leading-[1.1]">
                Más Fácil
              </h1>
            </div>

            {/* Descripción */}
            <div className="max-w-xl animate-fade-in-up">
              <p className="text-gray-700 text-base md:text-lg lg:text-xl leading-relaxed">
                Empaques flexibles y termoformados de alta calidad, diseñados para proteger y
                potenciar la imagen de sus productos.
              </p>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up">
              <Link
                href="/productos"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-orange-500/20 text-center flex items-center justify-center"
              >
                Explorar Categorías
              </Link>
              <Link
                href="/tienda"
                className="bg-white border-2 border-gray-200 hover:border-orange-200 hover:bg-orange-50 text-gray-900 px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-center flex items-center justify-center"
              >
                Tienda Digital
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Features />
      <Catalog />

      <AsesoresDeVentas />
      <Contactanos />
      <Footer />
    </main>
  );
}
