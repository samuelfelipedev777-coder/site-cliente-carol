"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import TextBlock from "@/components/TextBlock";
import { images } from "@/lib/images";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";

export default function Sobre() {
  return (
    <section id="sobre" className="mt-16 md:mt-24 px-6 lg:px-20">
      <div className="max-w-7xl md:px-20 mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 max-w-xl"
        >
          <p className="font-semibold text-sm tracking-wide">
            Especialista
          </p>

          <TextBlock 
            title="Carolina Viana, biomédica especializada em estética"
            description="Com formação em Biomedicina e certificações em procedimentos estéticos avançados, eu, Carolina, me dedico a oferecer tratamentos personalizados que respeitam as características únicas de cada paciente. Minha abordagem combina técnica refinada com sensibilidade, garantindo resultados naturais e harmoniosos."
            className="max-w-xl [&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl"
          />

          <ul className="list-disc pl-5 space-y-2 text-sm text-[#222023]">
            <li>Biomédica certificada em estética avançada</li>
            <li>Experiência em harmonização facial e rejuvenescimento</li>
            <li>Atendimento personalizado e focado em confiança</li>
          </ul>

          <div className="flex items-center gap-6 pt-2">
            <a href="#tratamentos">
              <Button variant="outline">
                Conhecer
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center items-center w-full lg:flex-1"
        >
          <Image
            src={images.carolQualificada}
            alt="Carolina Viana, biomédica especialista em estética"
            width={480}
            height={620}
            className="rounded-xl object-cover shadow-lg w-full md:w-[420px] lg:w-[480px]"
            priority
          />
        </motion.div>

      </div>
    </section>
  );
}