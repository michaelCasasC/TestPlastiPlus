import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import DocumentosElectronicos from "@/components/documentosElectronicos/documentos";
export default function DocumentosPage() {
  return (
    <main>
      <Navbar />
      <DocumentosElectronicos />
      <Footer />
    </main>
  );
}
