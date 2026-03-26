"use client";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export const fonts = {
  heading: "Fraunces",
  body: "Inter",
};

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#5c5854] text-white">
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-300 mb-2">Contato</p>

          <h2 className="text-3xl md:text-4xl mb-4 text-white">
            Entre em contato comigo
          </h2>

          <p className="text-gray-300 mb-10 text-lg md:text-xl">
            Estou pronta para responder suas dúvidas
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex gap-4 items-start">
              <FiMail className="text-white text-xl mt-1" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm text-gray-300">
                  Envie sua mensagem
                </p>
                <p className="text-sm text-gray-400">
                  contato@carolinaviana.com.br
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <FiPhone className="text-white text-xl mt-1" />
              <div>
                <p className="font-semibold">WhatsApp</p>
                <p className="text-sm text-gray-300">
                  Fale comigo direto
                </p>
                <a
                  href="https://wa.me/5531999324413"
                  target="_blank"
                  className="text-sm text-gray-400 hover:underline"
                >
                  +55 (31) 99932-4413
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <FiMapPin className="text-white text-xl mt-1" />
              <div>
                <p className="font-semibold">Endereço</p>
                <p className="text-sm text-gray-300">
                  Santa Luzia - MG, Brasil
                </p>
                <a
                  href="https://www.google.com/maps?q=Santa%20Luzia%20MG"
                  target="_blank"
                  className="text-sm text-gray-400 hover:underline"
                >
                  Ver localização →
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-full h-[400px] md:h-[500px] lg:h-[550px] rounded-xl overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps?q=Santa%20Luzia%20MG&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      <div className="border-t border-gray-500">
        <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <h2
              className="text-xl italic"
              style={{ fontFamily: fonts.heading }}
            >
              Carolina Viana
            </h2>
          </div>

          <div>
            <p className="mb-4 font-medium">Navegação</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#inicio">Início</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#tratamentos">Tratamentos</a></li>
              <li><a href="#footer">Contato</a></li>
              <li><a href="#resultados">Resultados</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 font-medium">Redes</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="https://www.instagram.com/carolina.rviana/" target="_blank">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://wa.me/5531999324413" target="_blank">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-4 font-medium">Sobre mim</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#sobre">Minha história</a></li>
              <li><a href="#tratamentos">Serviços</a></li>
              <li><a href="#resultados">Resultados</a></li>
              <li><a href="https://wa.me/5531999324413" target="_blank">Agendamentos</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 font-medium">Contato</p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#duvidas">Dúvidas</a></li>
              <li><a href="https://wa.me/5531999324413" target="_blank">Horários</a></li>
              <li><a href="#footer">Localização</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-500 py-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
            <p className="text-center md:text-left">
              © 2024 Carolina Viana Estética Avançada. Todos os direitos reservados.
            </p>

            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/carolina.rviana/"
                target="_blank"
                className="text-white text-lg hover:scale-110 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="text-white text-lg hover:scale-110 transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/5531999324413"
                target="_blank"
                className="text-white text-lg hover:scale-110 transition"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}