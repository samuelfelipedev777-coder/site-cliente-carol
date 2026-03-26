"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "Os procedimentos são seguros?",
    answer:
      "Sim, todos os procedimentos são realizados com técnicas seguras e produtos aprovados, sempre priorizando sua saúde e bem-estar.",
  },
  {
    question: "Preciso agendar com antecedência?",
    answer:
      "Recomendo o agendamento prévio para garantir seu horário e oferecer um atendimento mais personalizado.",
  },
  {
    question: "Os resultados são imediatos?",
    answer:
      "Alguns procedimentos apresentam resultados imediatos, enquanto outros evoluem com o tempo para um resultado mais natural.",
  },
  {
    question: "Como funciona a avaliação inicial?",
    answer:
      "Na avaliação, analiso suas necessidades e objetivos para indicar o melhor tratamento para você.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="duvidas" className="px-6 py-20 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-sm text-gray-500">Dúvidas</p>
        <h2 className="text-3xl md:text-4xl">Perguntas frequentes</h2>
      </motion.div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
            viewport={{ once: true }}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium">{faq.question}</span>

              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <FiChevronDown />
              </motion.div>
            </button>

            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? "auto" : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="px-5 pb-5 text-sm text-gray-600">
                {faq.answer}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}