import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Image from "next/image";

export default function Tienda() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Contenido que ocupa el espacio restante */}
      <div className="flex-1 flex items-center justify-center">
        <Image
          src="/images/mantenimiento.gif"
          alt="Sitio en mantenimiento"
          width={1200}
          height={600}
          className="w-full h-200 object-contain"
          unoptimized
        />
      </div>

      <Footer />
    </main>
  );
}
