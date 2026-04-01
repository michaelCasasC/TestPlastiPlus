import { Package, Box, Truck } from "lucide-react";

const features = [
  {
    icon: Package,
    title: "Soluciones Innovadoras",
    description:
      "Diseñamos la estructura perfecta para potenciar su marca y realzar la esencia de sus productos con nuestros empaques de alta calidad.",
  },
  {
    icon: Box,
    title: "Amplio Catálogo",
    description:
      "Más de 20 categorías de productos para consumo masivo que cubren todas las necesidades de distribución y retail.",
  },
  {
    icon: Truck,
    title: "Distribución Estratégica",
    description:
      "Ubicados en Santo Domingo de los Tsáchilas, el corazón logístico del Ecuador, conectando marcas y negocios eficientemente.",
  },
];

export function Features() {
  return (
    <section className="bg-white py-12 md:py-16 overflow-hidden">
      <div className="font-bold text-5xl flex flex-row justify-center mb-20">
        ¿Por qué nos eligen?
      </div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {features.map((feature, i) => {
          const Icon = feature.icon;

          return (
            <div
              key={i}
              className="flex flex-col gap-4 items-center text-center group transition-all duration-300"
            >
              {/* Icono */}
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-lg bg-orange-500 text-white group-hover:bg-orange-600 group-hover:scale-110 transition-all duration-300 shadow-lg shadow-orange-500/20">
                <Icon size={22} />
              </div>

              {/* Título */}
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                {feature.title}
              </h3>

              {/* Descripción */}
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import {
  BottleWine,
  Recycle,
  Utensils,
  ShoppingBag,
  Hand,
  SprayCan,
  Layers,
  Martini,
} from "lucide-react";
import { Film } from "lucide-react";

const categories = [
  {
    name: "Botellas Plásticas",
    region: "Envases y embalaje",
    image: "/images/categoriaInicio/botellasP.jpeg",
    description: "Botellas de diferentes tamaños y capacidades para bebidas y productos líquidos.",
  },
  {
    name: "Envases PET",
    region: "Envases y embalaje",
    image: "/images/categoriaInicio/pet.jpeg",
    description: "Envases PET transparentes y resistentes, ideales para alimentos y bebidas.",
  },
  {
    name: "Descartables",
    region: "Productos de un solo uso",
    image: "/images/categoriaInicio/desechables.jpeg",
    description: "Platos, vasos, cubiertos y accesorios desechables para eventos y restaurantes.",
  },
  {
    name: "Fundas Camiseta",
    region: "Bolsas plásticas",
    image: "/images/categoriaInicio/fundasCamiseta.jpeg",
    description: "Fundas tipo camiseta, prácticas y resistentes para el transporte de productos.",
  },
  {
    name: "Fundas de Papel",
    region: "Bolsas ecológicas",
    image: "/images/categoriaInicio/fundasPapel.jpeg",
    description: "Bolsas de papel kraft, una opción más sostenible y elegante.",
  },
  {
    name: "Guantes",
    region: "Protección personal",
    image: "/images/categoriaInicio/guantes.jpeg",
    description: "Guantes de nitrilo, látex y vinilo para uso alimentario e industrial.",
  },
  {
    name: "Limpieza y Hogar",
    region: "Productos de limpieza",
    image: "/images/categoriaInicio/limpieza.jpeg",
    description:
      "Detergentes, desinfectantes, escobas y artículos para el mantenimiento del hogar.",
  },
  {
    name: "Servilletas y Toallas",
    region: "Papelería desechable",
    image: "/images/categoriaInicio/servilletas.jpeg",
    description: "Servilletas, toallas de papel y rollos para uso en restaurantes y hogares.",
  },
  {
    name: "Vasos Plásticos",
    region: "Productos de un solo uso",
    image: "/images/categoriaInicio/vasos.jpeg",
    description:
      "Vasos desechables de diferentes tamaños y capacidades para bebidas frías y calientes.",
  },
  {
    name: "Rollos Film y Cintas",
    region: "Embalaje y protección",
    image: "/images/categoriaInicio/cintas.jpeg",
    description: "Film stretch, papel aluminio, cintas adhesivas y materiales para embalaje.",
  },
];

export function Catalog() {
  return (
    <section className="bg-gray-100 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Título */}
        <h2 className="text-2xl font-semibold text-gray-900 text-center md:text-left">
          Nuestras Categorías
        </h2>

        {/* Línea naranja */}
        <div className="w-16 h-1 bg-orange-500 mt-2 mb-10 rounded mx-auto md:mx-0"></div>

        {/* Grid de tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              style={{ backgroundImage: `url(${cat.image})` }}
              className="group relative h-50 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-cover bg-center bg-no-repeat flex flex-col justify-between"
            >
              {/* Overlay oscuro */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 group-hover:from-black/50 group-hover:via-black/30 group-hover:to-black/50 transition-all duration-500"></div>

              {/* Contenido */}
              <div className="relative z-10 p-6 flex flex-col h-full">
                {/* Nombre (arriba) */}
                <div>
                  <p className="text-white text-xl md:text-2xl font-semibold tracking-tight drop-shadow-md">
                    {cat.name}
                  </p>
                  {/* Subtítulo pequeño como en la imagen */}
                  {cat.region && (
                    <p className="text-white/90 text-sm mt-1 font-medium">{cat.region}</p>
                  )}
                </div>

                {/* Descripción pequeña (abajo)
                <div className="mt-auto">
                  <p className="text-white/80 text-sm leading-relaxed line-clamp-3">
                    {cat.description || "Descubre nuestra selección premium."}
                  </p>
                </div>
                 */}
              </div>

              {/* Flecha opcional (como en tu imagen) */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-3xl">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
import { Target, Eye } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-white py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Imagen */}
        <div className="relative w-full h-64 sm:h-80 md:h-[450px] group rounded-4xl overflow-hidden">
          <Image
            src="/images/misionV.png"
            alt="Misión y Visión PlastiPlus"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Contenido */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug">
            Nuestra Trayectoria y Compromiso
          </h2>

          {/* Línea decorativa */}
          <div className="w-16 h-1 bg-orange-500 mt-3 mb-8 md:mb-10 rounded mx-auto md:mx-0"></div>

          {/* Misión */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 items-center sm:items-start text-center sm:text-left group cursor-default">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <Target size={20} />
            </div>

            <div className="group-hover:translate-x-1 transition-transform duration-300">
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors duration-300">
                Nuestra Misión
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Nuestra misión es ser el proveedor líder en el mercado de empaques y productos de
                consumo masivo, a través de soluciones innovadoras y de alta calidad que satisfagan
                las necesidades de nuestros clientes, ofreciendo un servicio excepcional que permita
                establecer relaciones sólidas y duraderas de la mano de fabricantes y marcas
                reconocidas que cumplan con los estándares más exigentes de calidad.
              </p>
            </div>
          </div>

          {/* Visión */}
          <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center sm:text-left group cursor-default">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <Eye size={20} />
            </div>

            <div className="group-hover:translate-x-1 transition-transform duration-300">
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors duration-300">
                Nuestra Visión
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Nuestra visión es ser una empresa reconocida por la calidad de nuestros productos y
                la satisfacción total de nuestros clientes. Buscamos expandir nuestra presencia en
                nuevos mercados y fortalecer nuestra participación en los mercados existentes,
                ofreciendo un catálogo amplio y diversificado que permita la constante mejora y la
                adaptación al cambio, mediante una cultura de innovación y aprendizaje continuo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
