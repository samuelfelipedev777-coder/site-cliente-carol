import Hero from "@/sections/hero/hero";
import Sobre from "@/sections/sobre/sobre";
import Tratamentos from "@/sections/tratamentos/tratamentos";
import Diferenciais from "@/sections/diferenciais/diferenciais";
import Resultados from "@/sections/resultados/resultados";
import Depoimentos from "@/sections/depoimentos/depoimentos";
import RotativeBannerSection from "@/sections/RotativeBannerSection";
import Contato from "@/sections/contato/contato";
import Footer from "@/sections/footer/footer";
import FAQ from "@/sections/FAQ/faq";

export default function MainPage() {
  return (
    <>
    {/* LAYOUT DA PÁGINA AQUI */}
    <Hero />
    <Sobre />
    <Tratamentos />
    <Diferenciais />
    <Resultados />
    <Depoimentos />
    <RotativeBannerSection />
    <Contato />
    <FAQ />
    <Footer />
    </>
  );
}
