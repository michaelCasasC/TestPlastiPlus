import Navbar from "@/components/navbar";
import Empresa from "@/components/empresa/empresa";
import Footer from "@/components/footer";
import { NuestrosValores } from "@/components/empresa/empresa";
import AboutSection from "@/components/inicio/content";

export default function EmpresaPage() {
  return (
    <main>
      <Navbar />
      <Empresa />
      <AboutSection />
      <NuestrosValores />
      <Footer />
    </main>
  );
}
