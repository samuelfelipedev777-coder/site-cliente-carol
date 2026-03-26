"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import TextBlock from "@/components/TextBlock";
import { icons } from "@/lib/icons";
import Button from "@/components/Button";
import { FiChevronRight } from "react-icons/fi";

export default function Tratamentos () {
  return (
    <section id="tratamentos" className="mt-16 md:mt-44 px-6 lg:px-20">

      <div className="max-w-7xl mx-auto flex justify-center">
        <div className="flex flex-col items-center text-center gap-6 max-w-xl">

          <p className="font-semibold text-sm tracking-wide">
            Tratamentos
          </p>

          <TextBlock 
            title="Procedimentos estéticos para sua transformação"
            description="Cada tratamento é cuidadosamente selecionado e executado com precisão. Carolina utiliza técnicas modernas e produtos de primeira qualidade para alcançar resultados que realçam sua beleza natural."
            className="max-w-xl [&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl text-center"
          />

        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4"
        >
          <Image
            src={icons.face}
            alt="Icone estética"
            width={120}
            height={100}
            className="object-contain"
            priority
          />
          <TextBlock 
            title="Harmonização facial com equilíbrio"
            description="Realça proporções faciais respeitando sua identidade e características naturais."
            className="[&>h1]:text-xl md:[&>h1]:text-2xl text-center"
          />
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4"
        >
          <Image
            src={icons.products}
            alt="Icone estética"
            width={120}
            height={100}
            className="object-contain"
          />
          <TextBlock 
            title="Rejuvenescimento de pele com tecnologia"
            description="Restaura luminosidade e elasticidade através de procedimentos avançados e seguros."
            className="[&>h1]:text-xl md:[&>h1]:text-2xl text-center"
          />
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4"
        >
          <Image
            src={icons.precision}
            alt="Icone estética"
            width={120}
            height={100}
            className="object-contain"
          />
          <TextBlock 
            title="Preenchimentos e aplicações com precisão"
            description="Suaviza linhas de expressão e volume com resultados naturais e duradouros."
            className="[&>h1]:text-xl md:[&>h1]:text-2xl text-center"
          />
        </motion.div>

      </motion.div>

      <div className="flex items-center justify-center gap-6 pt-12">
        <a href="#resultados">
          <Button variant="outline">
            Ver resultados
          </Button>
        </a>

        <a
          href="https://www.instagram.com/carolina.rviana/"
          target="_blank"
          className="flex items-center gap-1 text-sm font-medium hover:opacity-70 transition"
        >
          Instagram
          <FiChevronRight size={18}/>
        </a>
      </div>

    </section>
  )
}