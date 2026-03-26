"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import TextBlock from "@/components/TextBlock";
import { images } from "@/lib/images";
import Button from "@/components/Button";

export default function Contato() {
  return (
    <section className="py-20 flex flex-col items-center gap-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 flex flex-col items-center gap-5 text-center"
      >
        <TextBlock
          title="Pronto para sua transformação?"
          description="Cada tratamento é cuidadosamente selecionado e executado com precisão. Carolina utiliza técnicas modernas e produtos de primeira qualidade para alcançar resultados que realçam sua beleza natural."
          className="max-w-2xl [&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl"
        />

        <div className="flex gap-3 justify-center">
          <Button variant="primary">
            <a
              href="https://api.whatsapp.com/send/?phone=5531999324413&text&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar
            </a>
          </Button>

          <Button variant="outline">
            <a
              href="https://www.instagram.com/carolina.rviana/"
              target="_blank"
              rel="noopener noreferrer"
            > 
              Fale comigo
            </a>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full px-6"
      >
        <div className="relative w-full max-w-[1200px] mx-auto aspect-[16/9] rounded-2xl overflow-hidden">
          <Image
            src={images.BannersSections.WomanBanner}
            alt="Banner"
            fill
            className="object-cover"
            priority
          />

          <div className="absolute inset-0 bg-black/10" />
        </div>
      </motion.div>
    </section>
  );
}