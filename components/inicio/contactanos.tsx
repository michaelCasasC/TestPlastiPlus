"use client";

import React from "react";
import { MapPin, Mail, Share2 } from "lucide-react";

export default function Contactanos() {
  const direccion = "Av. El cooperativismo y los Quinches, Santo Domingo – Ecuador.";
  const email = "documentos.plastiplus@gmail.com";
  const instagram = "plastiplus.ec"; //Usuario real de Instagram
  const facebook = "Plastiplus"; //usuario  real de Facebook

  // Link de Google Maps con la dirección real
  //const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`;
  const googleMapsUrl = "https://www.google.com/maps?q=-0.2771018,-79.1957626&output=embed";

  return (
    <section className="py-12 md:py-16 bg-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Parte izquierda: Información de contacto */}
            <div className="p-8 md:p-12 flex flex-col">
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Ponte en Contacto
                </h2>
                <p className="text-gray-600 mb-8 md:mb-10 text-sm md:text-base">
                  Estamos listos para atender tus requerimientos corporativos.
                </p>
              </div>

              {/* Dirección */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 mb-8 group cursor-default">
                <div className="w-6 h-6 flex-shrink-0 text-orange-600 group-hover:scale-125 transition-transform duration-300">
                  <MapPin className="w-full h-full" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1 group-hover:text-orange-600 transition-colors duration-300">
                    Dirección
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">{direccion}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 mb-8 group">
                <div className="w-6 h-6 flex-shrink-0 text-orange-600 group-hover:scale-125 transition-transform duration-300">
                  <Mail className="w-full h-full" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-1 group-hover:text-orange-600 transition-colors duration-300">
                    Email
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="text-gray-600 text-sm hover:text-orange-600 transition-colors break-all font-medium"
                  >
                    {email}
                  </a>
                </div>
              </div>

              {/* Síguenos */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 group cursor-default">
                <div className="w-6 h-6 flex-shrink-0 text-orange-600 group-hover:scale-125 transition-transform duration-300">
                  <Share2 className="w-full h-full" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                    Síguenos
                  </p>
                  <div className="flex flex-col gap-2 text-gray-600 text-sm">
                    <a
                      href={`https://www.instagram.com/${instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 hover:translate-x-1 transition-all duration-300 inline-flex items-center justify-center sm:justify-start gap-2"
                    >
                      Instagram: <span className="font-medium">@{instagram}</span>
                    </a>
                    <a
                      href={`https://www.facebook.com/61565968918975`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 hover:translate-x-1 transition-all duration-300 inline-flex items-center justify-center sm:justify-start gap-2"
                    >
                      Facebook: <span className="font-medium">@{facebook}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Parte derecha: Mapa */}
            <div className="relative h-72 sm:h-80 md:h-auto min-h-[300px] md:min-h-[380px]">
              <iframe
                src={googleMapsUrl}
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Plastiplus en Santo Domingo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
