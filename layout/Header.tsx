"use client";

import Button from "@/components/Button";
import { fonts } from "@/lib/fonts";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => setIsOpen(false);

  return (
    <header className="fixed w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <h1
          style={{ fontFamily: fonts.heading }}
          className="text-lg md:text-xl"
        >
          Carolina Viana
        </h1>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
        >
          <span
            className={`transition-all duration-300 ${
              isOpen ? "rotate-90" : "rotate-0"
            }`}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-4 text-sm text-black">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#tratamentos">Tratamentos</a>
          <a href="#resultados">Resultados</a>
          <a href="#footer">Contato</a>

          <Button variant="outline">Saiba mais</Button>
          <Button variant="primary">Agendar consulta</Button>
        </nav>
      </div>

      <nav
        className={`md:hidden absolute top-full left-0 w-full bg-white border-t shadow-lg transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-6 gap-4 text-black">
          <a href="#inicio" onClick={handleClick}>Início</a>
          <a href="#sobre" onClick={handleClick}>Sobre</a>
          <a href="#tratamentos" onClick={handleClick}>Tratamentos</a>
          <a href="#resultados" onClick={handleClick}>Resultados</a>
          <a href="#contato" onClick={handleClick}>Contato</a>

          <div className="flex flex-col gap-3 pt-2">
            <Button variant="outline">Saiba mais</Button>
            <Button variant="primary">Agendar consulta</Button>
          </div>
        </div>
      </nav>
    </header>
  );
}