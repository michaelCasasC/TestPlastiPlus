import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0A1428] text-white pt-16 pb-10 text-center">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-8">
          {/* Columna 1: Plastiplus */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Plastiplus</h3>
            <p className="text-gray-400 leading-relaxed max-w-xs">
              Líderes en empaques de alta gama y soluciones industriales de empaque flexible.
            </p>
          </div>

          {/* Columna 2: Empresa */}
          <div>
            <h4 className="font-semibold text-lg mb-5 text-white">EMPRESA</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/empresa" className="hover:text-white transition-colors">
                  La Empresa
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Recursos */}
          <div>
            <h4 className="font-semibold text-lg mb-5 text-white">RECURSOS</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/productos" className="hover:text-white transition-colors">
                  Categorías
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 4: Legal */}
          <div>
            <h4 className="font-semibold text-lg mb-5 text-white">LEGAL</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/aviso-privacidad" className="hover:text-white transition-colors">
                  Documentos Electronicos
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Plastiplus. Excelencia en Empaques de Alta Gama.</p>

            <p className="mt-4 md:mt-0">Santo Domingo • Ecuador</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
