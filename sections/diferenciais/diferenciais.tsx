"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import TextBlock from "@/components/TextBlock";
import { images } from "@/lib/images";
import { FiChevronRight } from "react-icons/fi";
import Button from "@/components/Button";

export default function Diferenciais() {
  return (
    <section id="resultados" className="mt-16 md:mt-32 px-6 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto flex flex-col items-center text-center gap-6"
      >
        <p className="font-semibold text-sm tracking-wide">
          Ver resultados
        </p>

        <TextBlock
          title="Por que escolher Carolina Viana estética"
          description="A clínica se destaca pela combinação de expertise profissional, 
          tecnologia de ponta e uma filosofia centrada no bem-estar do paciente. 
          Cada procedimento é planejado individualmente para garantir segurança e satisfação."
          className="max-w-xl [&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl text-center"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto mt-16 flex flex-col md:flex-row justify-center items-start gap-10 md:gap-14 lg:gap-20">
        {[ 
          {
            img: images.diferenciais.diferencial1,
            title: "Profissional altamente qualificada e certificada",
            desc: "Possuo formação sólida em biomedicina com especializações em estética avançada.",
          },
          {
            img: images.diferenciais.diferencial2,
            title: "Técnicas modernas com produtos premium",
            desc: "Utilizo equipamentos e insumos de primeira linha para resultados seguros e eficazes.",
          },
          {
            img: images.diferenciais.diferencial3,
            title: "Avaliação personalizada antes de cada procedimento",
            desc: "Cada paciente recebe análise detalhada para um plano de tratamento único e adequado.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center gap-6 max-w-sm"
          >
            <Image
              src={item.img}
              alt="Icone estética"
              width={280}
              height={150}
              className="w-[280px] h-[150px] object-cover rounded-xl"
              priority={i === 0}
            />

            <TextBlock
              title={item.title}
              description={item.desc}
              className="[&>h1]:text-xl md:[&>h1]:text-2xl text-center"
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
        className="flex items-center justify-center gap-6 pt-12"
      >
        <Button variant="outline">
          <a href="#resultados">
            Conhecer
          </a>
        </Button>

        <a
          href="https://www.instagram.com/carolina.rviana/"
          target="_blank"
          className="flex items-center gap-1 text-sm font-medium hover:opacity-70 transition"
        >
          Instagram
          <FiChevronRight size={18} />
        </a>
      </motion.div>
    </section>
  );
}