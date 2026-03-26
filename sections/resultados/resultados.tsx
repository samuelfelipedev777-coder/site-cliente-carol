"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import TextBlock from "@/components/TextBlock";
import { images } from "@/lib/images";

export default function Resultados() {
  return (
    <section id="resultados" className="bg-[#F2F2F2] mt-12 md:mt-32 px-6 lg:px-20 md:h-220 py-12 md:py-0">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <TextBlock
            title="Resultados reais"
            description="Transformações que respeitam a beleza natural de cada paciente"
            className="max-w-xl [&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl text-center"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full max-w-5xl rounded-4xl overflow-hidden"
        >
          <Image
            src={images.gridCases}
            alt="Resultados de procedimentos estéticos"
            width={1200}
            height={900}
            className="w-full h-[320px] md:h-[520px] lg:h-[620px] object-cover"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}