import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Contactanos from "@/components/contactanos/contactanos";
import AsesoresComerciales from "@/components/contactanos/ascesores";

export default function ContactanosPage() {
  return (
    <main>
      <Navbar />
      <Contactanos />
      <AsesoresComerciales />
      <Footer />
    </main>
  );
}
