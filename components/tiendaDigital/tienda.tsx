"use client";

import React, { useState } from "react";
import Image from "next/image";

const ciudadesTelefonos: Record<string, string> = {
  "Quito Sur": "593983605536",
  "Quito Norte": "593991663842",
  Sangolquí: "593986063511",
  Latacunga: "593983606161",
  Ambato: "593983604957",
  Esmeraldas: "593993641675",
  Quinindé: "593983605988",
  Pedernales: "593983605135",
  Chone: "593990619268",
  Quevedo: "593999467361",
  "Santo Domingo": "593994026762",
};

const productos = [
  {
    nombre: "Fundas Tipo Camiseta",
    imagen: "/images/productos/fundas-camiseta.png",
  },
  {
    nombre: "Envases PET",
    imagen: "/images/productos/envases-pet.jpg",
  },
  {
    nombre: "Vasos Plásticos",
    imagen: "/images/productos/vasos-plasticos.jpg",
  },
  {
    nombre: "Cubiertos Desechables",
    imagen: "/images/productos/cubiertos.jpg",
  },
];

export default function TiendaDigital() {
  const [productoSeleccionado, setProductoSeleccionado] = useState<string | null>(null);

  const enviarWhatsApp = (ciudad: string) => {
    if (!productoSeleccionado) return;

    const telefono = ciudadesTelefonos[ciudad];

    const mensaje = encodeURIComponent(
      `Hola, deseo información sobre el producto: *${productoSeleccionado}*. Mi ciudad es ${ciudad}.`,
    );

    const url = `https://wa.me/${telefono}?text=${mensaje}`;

    window.open(url, "_blank");

    setProductoSeleccionado(null);
  };

  return (
    <section className="py-16 bg-[#f8f7f4] mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Tienda Digital</h1>
          <p className="text-gray-600 max-w-2xl">
            Selecciona el producto que deseas y comunícate directamente con nuestro asesor comercial
            vía WhatsApp.
          </p>
        </div>

        {/* Productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productos.map((producto, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="relative h-64 bg-gray-100">
                <Image
                  src={producto.imagen}
                  alt={producto.nombre}
                  fill
                  className="object-contain p-6"
                />
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-xl mb-6">{producto.nombre}</h3>

                <button
                  onClick={() => setProductoSeleccionado(producto.nombre)}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-2xl transition-colors"
                >
                  Deseo este producto
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal seleccionar ciudad */}
      {productoSeleccionado && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">Selecciona tu ciudad</h3>

            <p className="text-gray-600 mb-6">
              Producto: <b>{productoSeleccionado}</b>
            </p>

            <div className="grid grid-cols-2 gap-3">
              {Object.keys(ciudadesTelefonos).map((ciudad) => (
                <button
                  key={ciudad}
                  onClick={() => enviarWhatsApp(ciudad)}
                  className="bg-gray-100 hover:bg-orange-500 hover:text-white py-2 rounded-lg transition"
                >
                  {ciudad}
                </button>
              ))}
            </div>

            <button
              onClick={() => setProductoSeleccionado(null)}
              className="mt-6 text-gray-500 hover:text-gray-800 text-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
