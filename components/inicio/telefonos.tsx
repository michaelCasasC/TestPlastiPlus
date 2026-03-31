"use client";

import React from "react";
import { MapPin, Phone } from "lucide-react";

const advisors = [
  { city: "Quito Sur", phone: "+593 98 360 5536" },
  { city: "Quito Norte", phone: "+593 99 166 3842" },
  { city: "Sangolquí", phone: "+593 98 606 3511" },
  { city: "Latacunga", phone: "+593 98 360 6161" },
  { city: "Ambato", phone: "+593 98 360 4957" },
  { city: "Esmeraldas", phone: "+593 99 364 1675" },
  { city: "Quinindé", phone: "+593 98 360 5988" },
  { city: "Pedernales", phone: "+593 98 360 5135" },
  { city: "Chone", phone: "+593 99 061 9268" },
  { city: "Quevedo", phone: "+593 99 946 7361" },
  { city: "Santo Domingo", phone: "+593 99 402 6762" },
];

export default function AsesoresDeVentas() {
  return (
    <section className="py-12 md:py-16 bg-[#f8f7f4] relative overflow-hidden">
      {/* Degradado de fondo (el que veníamos trabajando) */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(to top, 
            rgba(253, 170, 64, 0.35) 0%, 
            #FBF9F8 45%, 
            transparent 100%)`,
          clipPath: "polygon(0 0, 100% 0, 100% 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Asesores de Ventas</h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Atención personalizada en las principales regiones del país
          </p>
        </div>

        {/* Matriz - Oficina Principal */}
        <div className="mb-10 flex justify-center">
          <div className="bg-white rounded-2xl shadow-sm border border-orange-200 px-6 md:px-8 py-5 flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 w-full sm:w-auto hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex-shrink-0 flex items-center justify-center group-hover:bg-orange-600 transition-colors duration-300">
              <MapPin className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Matriz - Oficina Principal</p>
              <a
                href="tel:+593987793132"
                className="flex items-center justify-center sm:justify-start gap-2 text-orange-600 hover:text-orange-700 transition-colors mt-1 font-medium"
              >
                <Phone className="w-4 h-4 animate-pulse" />
                +593 98 779 3132
              </a>
            </div>
          </div>
        </div>

        {/* Grid de Asesores */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {advisors.map((advisor, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-5 md:p-6 border border-transparent hover:border-orange-200 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex-shrink-0 flex items-center justify-center mt-1 group-hover:bg-orange-600 transition-all duration-300 group-hover:rotate-12">
                  <MapPin className="w-5 h-5 text-orange-600 group-hover:text-white transition-colors duration-300" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2 md:mb-3 group-hover:text-orange-600 transition-colors duration-300">{advisor.city}</h3>

                  <a
                    href={`tel:${advisor.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 text-gray-700 hover:text-orange-600 transition-colors group-hover:text-orange-600"
                  >
                    <Phone className="w-4 h-4 group-hover:animate-bounce" />
                    <span className="font-medium text-sm md:text-base">{advisor.phone}</span>
                  </a>
                </div>
              </div>

              {/* Línea decorativa inferior */}
              <div className="h-0.5 w-0 group-hover:w-16 bg-gradient-to-r from-orange-400 to-amber-400 mt-4 md:mt-6 rounded-full transition-all duration-500" />
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-10">
          Llámanos o escríbenos para una atención personalizada
        </p>
      </div>
    </section>
  );
}
