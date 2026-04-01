"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, Download } from "lucide-react";

const categoriasProductos = [
  {
    categoria: "Fundas y Bolsas",
    productos: [
      {
        nombre: "Fundas Tipo Camiseta",
        descripcion:
          "Fundas plásticas tipo camiseta utilizadas comúnmente en supermercados y comercios.",
        imagen: "/images/productos/fundas-camiseta.png",
      },
      {
        nombre: "Fundas Multimarca Tipo Camiseta",
        descripcion: "Fundas tipo camiseta con diseños de diferentes marcas para uso comercial.",
        imagen: "/images/productos/fundas-multimarca.jpg",
      },
      {
        nombre: "Fundas Naturales",
        descripcion: "Fundas ecológicas o biodegradables para diferentes tipos de comercio.",
        imagen: "/images/productos/naturales2.jpeg",
      },
      {
        nombre: "Fundas Polifan",
        descripcion:
          "Fundas resistentes elaboradas con material polifan para embalaje o almacenamiento.",
        imagen: "/images/productos/fundas-polifan.png",
      },
      {
        nombre: "Doble Funda y Fundas Asadero",
        descripcion: "Fundas especiales para asaderos o alimentos calientes.",
        imagen: "/images/productos/asadero.jpeg",
      },
      {
        nombre: "Fundas Chequeras",
        descripcion: "Fundas utilizadas para proteger o transportar chequeras y documentos.",
        imagen: "/images/productos/chequera.jpeg",
      },
      {
        nombre: "Fundas de Papel",
        descripcion: "Fundas elaboradas en papel para comercios y negocios de alimentos.",
        imagen: "/images/productos/papel.jpeg",
      },
      {
        nombre: "Fundas y Rollos de Basura",
        descripcion: "Fundas resistentes para recolección y manejo de desechos.",
        imagen: "/images/productos/rollos.jpeg",
      },
    ],
  },
  {
    categoria: "Envases y Empaques",
    productos: [
      {
        nombre: "Envases Clear",
        descripcion: "Envases transparentes ideales para presentación de alimentos.",
        imagen: "/images/productos/clear.jpeg",
      },
      {
        nombre: "Envases Descartables",
        descripcion: "Envases prácticos de un solo uso para alimentos y bebidas.",
        imagen: "/images/productos/descartables.jpeg",
      },
      {
        nombre: "Envases PET",
        descripcion: "Envases fabricados en plástico PET para bebidas y alimentos.",
        imagen: "/images/productos/pet.jpeg",
      },
      {
        nombre: "Envases Térmicos",
        descripcion: "Envases diseñados para conservar la temperatura de los alimentos.",
        imagen: "/images/productos/termicos.jpeg",
      },
      {
        nombre: "Tarrinas - Tapa - Mini Tarrinas Termoformado",
        descripcion: "Recipientes termoformados con tapa ideales para alimentos preparados.",
        imagen: "/images/productos/miniTarrinas.jpeg",
      },
    ],
  },
  {
    categoria: "Desechables para Alimentos",
    productos: [
      {
        nombre: "Cubiertos",
        descripcion: "Cubiertos desechables de plástico para restaurantes y eventos.",
        imagen: "/images/productos/cubiertos.jpeg",
      },
      {
        nombre: "Vasos Plásticos",
        descripcion: "Vasos desechables para bebidas frías o calientes.",
        imagen: "/images/productos/vasosPlasticos.jpeg",
      },
      {
        nombre: "Sorbetes, Pica Papas y Palo Pincho",
        descripcion: "Accesorios desechables para alimentos, bebidas y snacks.",
        imagen: "/images/productos/sorbetes.jpeg",
      },
    ],
  },
  {
    categoria: "Papel y Servilletas",
    productos: [
      {
        nombre: "Servilletas y Toallas",
        descripcion: "Servilletas y toallas de papel para uso doméstico o comercial.",
        imagen: "/images/productos/servilletas.jpeg",
      },
      {
        nombre: "Limpiones y Papeles",
        descripcion: "Papeles absorbentes y limpiones para limpieza o cocina.",
        imagen: "/images/productos/limpiones.jpeg",
      },
      {
        nombre: "Papel y Envases de Aluminio",
        descripcion: "Productos de papel aluminio para conservación y preparación de alimentos.",
        imagen: "/images/productos/aluminio.jpeg",
      },
    ],
  },
  {
    categoria: "Embalaje",
    productos: [
      {
        nombre: "Rollos Film y Cintas Embalaje",
        descripcion: "Film plástico y cintas adhesivas para embalaje y protección de productos.",
        imagen: "/images/productos/film.jpeg",
      },
      {
        nombre: "Rollos Precorte",
        descripcion: "Rollos plásticos precortados para facilitar su uso en empaques.",
        imagen: "/images/productos/precorte.jpeg",
      },
    ],
  },
  {
    categoria: "Limpieza y Protección",
    productos: [
      {
        nombre: "Guantes",
        descripcion: "Guantes desechables para manipulación de alimentos o limpieza.",
        imagen: "/images/productos/guantes.jpeg",
      },
      {
        nombre: "Limpieza y Hogar",
        descripcion: "Productos para limpieza y mantenimiento del hogar o negocio.",
        imagen: "/images/productos/limpieza.jpeg",
      },
    ],
  },
  {
    categoria: "Medición y Almacenamiento",
    productos: [
      {
        nombre: "Arroberas y Quintaleras",
        descripcion: "Recipientes o sacos utilizados para almacenar o medir productos a granel.",
        imagen: "/images/productos/arrobas.jpeg",
      },
      {
        nombre: "Botellas Plásticas",
        descripcion: "Botellas de plástico para líquidos y bebidas.",
        imagen: "/images/productos/botellas.jpeg",
      },
    ],
  },
  {
    categoria: "Productos de Temporada",
    productos: [
      {
        nombre: "Temporada",
        descripcion: "Productos especiales disponibles según la temporada o festividades.",
        imagen: "/images/productos/temporada.jpeg",
      },
    ],
  },
];

export default function CatalogoProductos() {
  const [categoriaActiva, setCategoriaActiva] = useState<string>("Todas");
  const [busqueda, setBusqueda] = useState<string>("");

  const productosFiltrados = useMemo(() => {
    let productos: any[] = [];

    if (categoriaActiva === "Todas") {
      productos = categoriasProductos.flatMap((cat) =>
        cat.productos.map((p) => ({ ...p, categoria: cat.categoria })),
      );
    } else {
      const catSeleccionada = categoriasProductos.find((c) => c.categoria === categoriaActiva);
      if (catSeleccionada) {
        productos = catSeleccionada.productos.map((p) => ({
          ...p,
          categoria: catSeleccionada.categoria,
        }));
      }
    }

    if (busqueda.trim()) {
      const termino = busqueda.toLowerCase().trim();
      productos = productos.filter(
        (p) =>
          p.nombre.toLowerCase().includes(termino) || p.descripcion.toLowerCase().includes(termino),
      );
    }

    return productos;
  }, [categoriaActiva, busqueda]);

  const categorias = ["Todas", ...categoriasProductos.map((c) => c.categoria)];

  return (
    <section className="relative py-16 bg-[#fffdf6] mt-20 overflow-hidden">
      {/* Fondo con imagen, opacidad baja y desvanecimiento hacia abajo */}
      <div
        className="absolute inset-0 z-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage: 'url("/images/Empresa/heroEmpresa.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "linear-gradient(to bottom, black, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-center items-start lg:items-center mb-12 gap-6 animate-fade-in relative">
          <div className="flex flex-col gap-6 justify-center text-center items-center bg-orange-50/60 backdrop-blur-md p-6 md:p-12 rounded-[30px] md:rounded-[40px] shadow-sm border border-white/50 w-full max-w-4xl mx-auto">
            <div>
              <div className="inline-flex items-center justify-center rounded-full bg-orange-100 px-4 py-1 w-fit mb-4 md:mb-6">
                <p className="text-[10px] md:text-sm font-bold text-orange-400 tracking-wider">
                  GARANTIZAMOS CALIDAD
                </p>
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 md:mb-10 text-center">
                Catálogo de Productos
              </h1>
              <p className="text-base md:text-lg text-orange-400 max-w-2xl mx-auto">
                Potencia tus productos con nuestros empaques
              </p>
            </div>

            <div className="relative w-full max-w-md animate-fade-in mt-2">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 md:py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-orange-400 transition-colors text-sm md:text-base"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-10">
          {/* Sidebar */}
          {/*
          <div className="lg:w-72 flex-shrink-0">
            <div className="sticky top-6">
              <h3 className="font-semibold text-lg mb-4 animate-fade-in">Filtrar por Categoría</h3>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-fade-in">
                <ul className="space-y-2">
                  {categorias.map((cat, index) => (
                    <li key={cat}>
                      <button
                        onClick={() => setCategoriaActiva(cat)}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                          categoriaActiva === cat
                            ? "bg-orange-500 text-white font-medium"
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
*/}
          {/* Grid de productos - Animación más simultánea */}
          <div className="flex-1">
            {productosFiltrados.length === 0 ? (
              <div className="text-center py-20 text-gray-500 animate-fade-in">
                No se encontraron productos con ese filtro.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:mx-0">
                {productosFiltrados.map((producto, index) => (
                  <div
                    key={index}
                    className="bg-white/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group animate-fade-in"
                    style={{ animationDelay: `${index * 40}ms` }} // ← Delay muy pequeño
                  >
                    <div className="relative h-64 w-full overflow-hidden">
                      <Image
                        src={producto.imagen}
                        alt={producto.nombre}
                        fill
                        className="object-cover p-6 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="font-semibold text-xl text-gray-900 mb-3 line-clamp-2">
                        {producto.nombre}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                        {producto.descripcion}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
