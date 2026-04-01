import Navbar from "@/components/navbar";
import TiendaDigital from "@/components/tiendaDigital/tienda";
import Footer from "@/components/footer";

export default function Tienda() {
  return (
    <main>
      <Navbar />
      <div className=" min-h-screen flex flex-col items-center justify-center gap-4 mt-32 text-6xl ">
        ¡En mantenimiento!
      </div>
      <Footer />
    </main>
  );
}
