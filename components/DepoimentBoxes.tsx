import { images } from "@/lib/images";
import DepoimentCard from "./DepoimentCard";

export default function DepoimentBoxes() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-20 w-full">
      <DepoimentCard
        text="Encontrei a profissional que eu procurava há anos, amei."
        name="Marina Silva"
        image={images.clientes.cliente1}
      />

      <DepoimentCard
        text="Os resultados foram naturais e exatamente o que eu esperava."
        name="Fernanda Costa"
        image={images.clientes.cliente2}
      />

      <DepoimentCard
        text="Sinto-me mais confiante e a técnica da Carol é impecável."
        name="Juliana Rocha"
        image={images.clientes.cliente3}
      />
    </div>
  );
}