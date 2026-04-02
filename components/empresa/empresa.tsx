"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, Lightbulb, Handshake, Users } from "lucide-react";

const valores = [
  {
    icon: Award,
    titulo: "Calidad",
    descripcion: "Excelencia técnica garantizada en cada solución de empaque.",
  },
  {
    icon: Lightbulb,
    titulo: "Innovación",
    descripcion: "Búsqueda constante de materiales y procesos más eficientes.",
  },
  {
    icon: Handshake,
    titulo: "Compromiso",
    descripcion: "Distribución rigurosa y puntualidad garantizada",
  },
  {
    icon: Users,
    titulo: "Servicio al Cliente",
    descripcion: "Soluciones personalizadas y experto acompañamiento técnico",
  },
];

export default function Empresa() {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="bg-white mt-20">
        <div className="relative h-[450px] md:h-[650px] flex items-center overflow-hidden">
          {/* VIDEO HERO */}
          <div
            className="absolute inset-0 z-0 cursor-pointer"
            onPointerDown={() => setOpenVideo(true)}
          >
            <video autoPlay muted loop playsInline className="w-full h-full object-cover">
              <source src="/images/video/videoCorporativo.mp4" type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 pointer-events-none" />
          </div>

          {/* CONTENIDO */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 md:px-5 py-2 rounded-full mb-4 md:mb-6 animate-fade-in-down">
              <span className="text-[10px] md:text-sm font-medium tracking-widest">
                EXCELENCIA EN DISTRIBUCIÓN
              </span>
            </div>

            <h1 className="text-3xl md:text-6xl font-bold leading-tight mb-4 md:mb-6 animate-fade-in-up">
              Sobre Nuestra Empresa
            </h1>

            <p className="text-base md:text-2xl max-w-3xl mx-auto text-gray-200 animate-fade-in-up px-2">
              Conectamos las mejores soluciones en empaques y productos de consumo masivo para
              negocios y distribuidores.
            </p>

            <div className="mt-8 md:mt-10 flex justify-center animate-fade-in-up">
              <div className="bg-orange-500 text-white px-5 md:px-6 py-2 rounded-xl font-bold text-base md:text-lg inline-flex items-center gap-2 shadow-lg">
                PLASTI PLUS
              </div>
            </div>
          </div>
        </div>

        {/* ================= QUIENES SOMOS ================= */}

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 md:w-12 bg-orange-500" />
                <span className="text-orange-600 text-sm md:text-base font-medium tracking-widest">
                  CONÓCENOS
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">¿Quiénes Somos?</h2>

              <div className="text-base md:text-lg text-gray-700 leading-relaxed space-y-4 md:space-y-6">
                <p>
                  Nos especializamos en la comercialización de productos de consumo masivo, con un
                  enfoque técnico en empaques termoformados y flexibles de alta calidad.
                </p>

                <p>
                  Nuestro objetivo es ofrecer soluciones que optimicen la operación de negocios y
                  distribuidores, garantizando calidad, eficiencia y confianza.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-8 md:mt-12">
                <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-2xl md:rounded-3xl hover:shadow-md transition-all">
                  <div className="font-semibold text-orange-600 text-sm mb-2 uppercase tracking-wide">
                    ESPECIALIZACIÓN
                  </div>
                  <div className="text-base md:text-lg text-gray-700 font-medium">
                    Empaques Flexibles y Termoformados
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-2xl md:rounded-3xl hover:shadow-md transition-all">
                  <div className="font-semibold text-orange-600 text-sm mb-2 uppercase tracking-wide">
                    ENFOQUE
                  </div>
                  <div className="text-base md:text-lg text-gray-700 font-medium">
                    Mercados Tradicionales, modernos y consumidor final.
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl aspect-video lg:aspect-auto lg:h-full min-h-[250px] md:min-h-[420px]">
              <Image
                src="/images/Empresa/quienesSomos.png"
                alt="Proceso de producción Plastiplus"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= MODAL VIDEO ================= */}

      {openVideo && (
        <div
          className="fixed inset-0 bg-black/90 z-[999] flex items-center justify-center p-4"
          onPointerDown={() => setOpenVideo(false)}
        >
          <div className="relative w-full max-w-6xl">
            <video
              controls
              autoPlay
              playsInline
              className="w-full h-auto rounded-xl"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <source src="/images/video/videoCorporativo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      <NuestrosValores />
    </>
  );
}

export function NuestrosValores() {
  return (
    <>
      <section className="py-12 md:py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-16">
            <div className="inline-flex items-center gap-3 mb-4 animate-fade-in-down">
              <div className="h-px w-8 md:w-12 bg-orange-500" />
              <span className="text-orange-600 text-sm md:text-base font-medium tracking-widest uppercase">
                NUESTROS PILARES
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
              Nuestros Valores
            </h2>

            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto animate-fade-in-up">
              Los pilares que sostienen cada entrega y cada relación comercial en Plasti Plus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {valores.map((valor, index) => {
              const Icon = valor.icon;
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-100 hover:border-orange-200 p-6 md:p-8 rounded-2xl md:rounded-3xl transition-all hover:shadow-xl group animate-fade-in-up"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-orange-100 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                    <Icon className="w-6 h-6 md:w-8 md:h-8 text-orange-500 group-hover:scale-110 transition-transform" />
                  </div>

                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 md:mb-3">
                    {valor.titulo}
                  </h3>

                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    {valor.descripcion}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
