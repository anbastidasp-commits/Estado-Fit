import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Categorias from "@/components/sections/Categorias";
import Productos from "@/components/sections/Productos";
import Nosotros from "@/components/sections/Nosotros";
import Galeria from "@/components/sections/Galeria";
import Testimonios from "@/components/sections/Testimonios";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categorias />
        <Productos />
        <Nosotros />
        <Galeria />
        <Testimonios />
      </main>
      <Footer />
    </>
  );
}
