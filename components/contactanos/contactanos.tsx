"use client";

import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";
import Image from "next/image";

export default function Contactanos() {
  return (
    <section className="relative py-20 bg-[#f8f7f4] overflow-hidden mt-20">
      {/* Imagen de fondo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Empresa/heroEmpresa.png"
          alt="Fondo Contacto"
          fill
          className="object-cover opacity-10"
          priority
        />
      </div>

      {/* Patrón de puntos */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] bg-[length:20px_20px] opacity-40 z-0" />

      {/* Contenido principal */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6">
        {/* Título - Mejorado y centrado */}
        <div className="text-center mb-10 md:mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center bg-orange-100 text-orange-700 text-xs md:text-sm font-semibold px-4 md:px-6 py-2 rounded-full mb-4 md:mb-6 shadow-sm">
            ESTAMOS PARA SERVIRTE
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 tracking-tight">
            Contáctanos
          </h1>

          <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Conectando la industria con precisión. Encuentra la solución logística y de empaque
            ideal para tu negocio.
          </p>
        </div>

        {/* Tarjeta principal - Mejor centrada y con animaciones */}
        <div
          className="bg-white rounded-3xl shadow-2xl p-6 md:p-12 lg:p-16 max-w-2xl mx-auto 
                        animate-slide-up hover:shadow-3xl transition-all duration-500"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 md:mb-12 text-center">Oficina Matriz</h2>

          <div className="space-y-8 md:space-y-12">
            {/* Dirección */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 items-center sm:items-start text-center sm:text-left group">
              <div
                className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0 
                            group-hover:bg-orange-200 transition-colors duration-300"
              >
                <MapPin className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1 md:mb-2 text-lg">Dirección</p>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  Av. El cooperativismo y los Quinches
                  <br />
                  Santo Domingo – Ecuador
                </p>
              </div>
            </div>

            {/* Correo */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 items-center sm:items-start text-center sm:text-left group">
              <div
                className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0 
                            group-hover:bg-orange-200 transition-colors duration-300"
              >
                <Mail className="w-6 h-6 text-orange-600" />
              </div>
              <div className="w-full overflow-hidden">
                <p className="font-semibold text-gray-900 mb-1 md:mb-2 text-lg">Correo Electrónico</p>
                <a
                  href="mailto:documentos.plastiplus@gmail.com"
                  className="text-sm md:text-base text-gray-600 hover:text-orange-600 transition-all duration-300 font-medium break-words"
                >
                  documentos.plastiplus@gmail.com
                </a>
              </div>
            </div>

            {/* Teléfono */}
            <div className="flex flex-col sm:flex-row gap-4 md:gap-5 items-center sm:items-start text-center sm:text-left group">
              <div
                className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0 
                            group-hover:bg-orange-200 transition-colors duration-300"
              >
                <Phone className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1 md:mb-2 text-lg">Teléfono Matriz</p>
                <a
                  href="tel:+593987793132"
                  className="text-sm md:text-base text-gray-600 hover:text-orange-600 transition-all duration-300 font-medium"
                >
                  +593 98 779 3132
                </a>
              </div>
            </div>
          </div>

          {/* Redes sociales - Mejorado */}
          <div className="mt-16 pt-10 border-t border-gray-100 text-center">
            <p className="font-semibold text-gray-900 mb-6">Síguenos en redes sociales</p>

            <div className="flex justify-center gap-8">
              <a
                href="https://www.instagram.com/plastiplus.ec"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white border border-gray-200 hover:border-orange-500 rounded-2xl flex items-center justify-center 
                         transition-all duration-300 hover:scale-110 hover:shadow-xl group"
              >
                <FaInstagram className="w-7 h-7 text-gray-700 group-hover:text-orange-600 transition-colors" />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61565968918975"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white border border-gray-200 hover:border-orange-500 rounded-2xl flex items-center justify-center 
                         transition-all duration-300 hover:scale-110 hover:shadow-xl group"
              >
                <FaFacebookF className="w-7 h-7 text-gray-700 group-hover:text-orange-600 transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
