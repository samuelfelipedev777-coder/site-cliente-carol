"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/Button";
import CustomImage from "@/components/CustomImage";
import TextBlock from "@/components/TextBlock";
import Header from "@/layout/Header";
import { images } from "@/lib/images";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const bannerArray = [
  images.banners.main,
  images.cuidados.estetica1,
  images.cuidados.estetica2,
  images.cuidados.estetica3,
  images.cuidados.estetica4,
  images.cuidados.estetica5,
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % bannerArray.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Header />

      <section
        id="inicio"
        className="flex flex-col justify-center items-center pt-24 px-4 md:px-0 gap-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-5 my-10 md:my-20 items-center text-center"
        >
          <TextBlock
            title="Estética avançada para quem valoriza a beleza natural"
            description="Procedimentos sofisticados realizados por Carolina Viana, biomedica especializada em harmonização facial e rejuvenescimento de pele com técnicas modernas e resultados que respeitam sua individualidade."
            className="max-w-4xl text-center md:text-center px-2"
          />

          <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-5 w-full md:w-auto px-6 md:px-0">
            <Button variant="primary" className="w-full md:w-auto">
              <a
                href="https://api.whatsapp.com/send/?phone=5531999324413&text&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
              >
                Agendar avaliação
              </a>
            </Button>

            <Button variant="outline" className="w-full md:w-auto">
              <a href="#sobre">
                Conhecer mais
              </a>
            </Button>
          </div>
        </motion.div>

        <div className="relative mt-2 md:mt-10 flex justify-center items-center w-full max-w-[1600px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full"
            >
              <CustomImage
                src={bannerArray[current]}
                alt={`Banner ${current + 1}`}
                width={1600}
                height={650}
                className="w-full h-[300px] md:h-[650px] object-cover md:object-contain rounded-2xl"
              />
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() =>
              setCurrent(
                (current - 1 + bannerArray.length) % bannerArray.length
              )
            }
            className="hidden md:flex absolute left-7 top-1/2 -translate-y-1/2 rounded-lg bg-primary text-white p-2 cursor-pointer z-10 hover:scale-110 transition"
          >
            <FaChevronLeft size={32} />
          </button>

          <button
            onClick={() => setCurrent((current + 1) % bannerArray.length)}
            className="hidden md:flex absolute right-7 top-1/2 -translate-y-1/2 rounded-lg bg-primary text-white p-2 cursor-pointer z-10 hover:scale-110 transition"
          >
            <FaChevronRight size={32} />
          </button>
        </div>
      </section>
    </>
  );
}