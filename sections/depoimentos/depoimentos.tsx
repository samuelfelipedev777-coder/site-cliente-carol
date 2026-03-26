"use client";
import { motion } from "framer-motion";
import DepoimentBoxes from "@/components/DepoimentBoxes";
import TextBlock from "@/components/TextBlock";

export default function Depoimentos() {
  return (
    <section className="py-16 px-6 lg:py-24 lg:px-30">
      <div className="flex flex-col gap-10 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <TextBlock
            title="Depoimentos reais"
            description="O que nossos pacientes dizem"
            className="max-w-xl [&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true }}
        >
          <DepoimentBoxes />
        </motion.div>
      </div>
    </section>
  );
}