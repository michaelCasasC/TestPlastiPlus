"use client";

import React from "react";
import { Phone, MapPin } from "lucide-react";

const asesores = [
  {
    ciudad: "Quito Sur",
    telefono: "+593 98 360 5536",
    horario: "Lunes a Viernes 08:00 - 18:00",
    tipo: "Atención Regional",
  },
  {
    ciudad: "Quito Norte",
    telefono: "+593 99 166 3842",
    horario: "Lunes a Viernes 08:00 - 18:00",
    tipo: "Atención Regional",
  },
  {
    ciudad: "Sangolquí",
    telefono: "+593 98 606 3511",
    tipo: "Atención Regional",
  },
  {
    ciudad: "Latacunga",
    telefono: "+593 98 360 6161",
    tipo: "Distribución Directa",
  },
  {
    ciudad: "Ambato",
    telefono: "+593 98 360 4957",
    tipo: "Centro Logístico",
  },
  {
    ciudad: "Esmeraldas",
    telefono: "+593 99 364 1675",
    tipo: "Zona Costa Norte",
  },
  {
    ciudad: "Quinindé",
    telefono: "+593 98 360 5988",
    tipo: "Agente de Ventas",
  },
  {
    ciudad: "Pedernales",
    telefono: "+593 98 360 5135",
    tipo: "Agente de Ventas",
  },
  {
    ciudad: "Chone",
    telefono: "+593 99 061 9268",
    tipo: "Servicio Regional",
  },
  {
    ciudad: "Quevedo",
    telefono: "+593 99 946 7361",
    tipo: "Agente de Ventas",
  },
  {
    ciudad: "Santo Domingo",
    telefono: "+593 99 402 6762",
    tipo: "Coordinación Nacional Plasti Plus",
    esPrincipal: true,
  },
];

export default function AsesoresComerciales() {
  return (
    <section className="py-20 bg-[#f8f7f4]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Título */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-3">Asesores Comerciales</h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Contamos con presencia estratégica en todo el territorio nacional para brindarte
              atención personalizada de forma inmediata.
            </p>
          </div>
          <div className="hidden md:block w-24 h-0.5 bg-orange-500 mt-4 md:mt-0" />
        </div>

        {/* Grid de Asesores */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {asesores.map((asesor, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all border border-transparent hover:border-orange-200 group ${
                asesor.esPrincipal ? "ring-2 ring-orange-500/30" : ""
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="inline-block bg-orange-100 text-orange-700 text-xs font-medium px-3 py-1 rounded-full mb-3">
                    {asesor.ciudad.toUpperCase()}
                  </span>
                  {asesor.esPrincipal && (
                    <span className="ml-2 text-[10px] font-bold text-orange-600 tracking-widest">
                      HUB PRINCIPAL
                    </span>
                  )}
                </div>
                <div className="w-8 h-8 bg-orange-100 rounded-2xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <Phone className="w-4 h-4 text-orange-600" />
                </div>
              </div>

              <a
                href={`tel:${asesor.telefono.replace(/\s+/g, "")}`}
                className="block text-2xl font-semibold text-gray-900 hover:text-orange-600 transition-colors mb-3"
              >
                {asesor.telefono}
              </a>

              {asesor.horario && <p className="text-sm text-gray-500">{asesor.horario}</p>}

              {asesor.tipo && <p className="text-sm text-gray-600 mt-1">{asesor.tipo}</p>}
            </div>
          ))}
        </div>

        {/* Nota inferior */}
        <div className="text-center mt-12 text-sm text-gray-500">
          Llama directamente a tu asesor zonal para una atención más rápida
        </div>
      </div>
    </section>
  );
}
