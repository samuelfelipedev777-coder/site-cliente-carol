"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import TextBlock from "@/components/TextBlock";

const images = [
  "/assets/images/Ambiente_Clinico_ResizedImage1.png",
  "/assets/images/Ambiente_Clinico_Image2.png",
  "/assets/images/Ambiente_Clinico_Image3.png",
  "/assets/images/Ambiente_Clinico_Image4.png",
];

function Dots({ total, current, onChange }: { total: number; current: number; onChange: (i: number) => void }) {
  return (
    <div className="flex items-center justify-end pr-6 lg:pr-10 gap-2 mt-6 w-full">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i)}
          className={`w-1.5 h-1.5 rounded-full transition ${
            i === current ? "bg-black scale-110" : "bg-black/30"
          }`}
        />
      ))}
    </div>
  );
}

export default function RotativeBannerSection() {
  const [index, setIndex] = useState(0);

  function next() {
    setIndex((prev) => (prev + 1) % images.length);
  }

  function prev() {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  }

  return (
    <section className="w-full py-24 bg-[#F4EDE4] overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-full lg:w-[45%] px-6 lg:px-16"
        >
          <TextBlock
            title="Ambiente clínico"
            description="Espaço sofisticado e acolhedor para seu conforto"
            className="[&>h1]:text-2xl md:[&>h1]:text-3xl lg:[&>h1]:text-5xl"
          />
        </motion.div>

        <div className="relative w-full lg:w-[55%]">

          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-md bg-white flex items-center justify-center shadow hover:scale-110 transition"
          >
            <FiChevronLeft size={20} />
          </button>

          <div className="flex flex-col items-center">

            <div className="flex gap-6 overflow-hidden items-center px-6 lg:px-0">

              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-[320px] h-[320px] md:w-[420px] md:h-[420px]">
                    <Image
                      src={images[index]}
                      alt="Ambiente clínico"
                      width={1200}
                      height={1200}
                      className="w-full h-full object-cover rounded-xl"
                      priority
                    />
                  </div>

                  <div className="hidden md:block flex-shrink-0 w-[320px] h-[320px] md:w-[420px] md:h-[420px] opacity-80">
                    <Image
                      src={images[(index + 1) % images.length]}
                      alt="Ambiente clínico"
                      width={1200}
                      height={1200}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>

            <Dots total={images.length} current={index} onChange={setIndex} />

          </div>

          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-md bg-white flex items-center justify-center shadow hover:scale-110 transition"
          >
            <FiChevronRight size={20} />
          </button>

        </div>

      </div>
    </section>
  );
}