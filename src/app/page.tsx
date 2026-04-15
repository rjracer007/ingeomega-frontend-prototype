import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Vacantes from "@/components/Vacantes"; // Importamos el nuevo componente

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Stats />
      <Vacantes />
    </main>
  );
}