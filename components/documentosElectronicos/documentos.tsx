import Image from "next/image";
export default function DocumentosElectronicos() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 mt-10">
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
    </main>
  );
}
