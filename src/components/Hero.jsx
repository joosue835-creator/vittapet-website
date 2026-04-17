import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import heroImg from '../assets/hero.png';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-accent">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Veterinário em ação" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-secondary text-white px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-wider uppercase">
              Excelência em Medicina Veterinária
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tighter">
              Entregar resultados <span className="text-secondary">excepcionais</span> que superam expectativas.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed font-medium">
              Ajudamos empresas e profissionais que buscam qualidade técnica e um relacionamento duradouro para o sucesso do seu pet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/5534996619191" 
                target="_blank"
                className="btn-white group"
              >
                Quero Falar com Especialista
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </a>
              <a 
                href="#servicos" 
                className="btn-outline border-white text-white hover:bg-white hover:text-accent font-black uppercase tracking-tighter"
              >
                Conhecer Nossos Serviços
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;
