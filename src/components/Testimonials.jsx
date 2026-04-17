import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: "Maria Julia De Ávila",
    role: "Cliente Google Reviews",
    content: "Melhor pet de todos! São super atenciosos com nossos bichinhos, caprichosos e amorosos. Super recomendo!",
    avatar: "https://i.pravatar.cc/150?u=mariajulia"
  },
  {
    name: "Almei Mendes Teixeira",
    role: "Proprietária da Mel Mendes",
    content: "Eu não tenho o que reclamar, são ótimos profissionais. Minha filha Mel Mendes vai lá para se cuidar desde os 45 dias e ela já está com 2 anos e ama eles. São os melhores na minha opinião.",
    avatar: "https://i.pravatar.cc/150?u=almei"
  },
  {
    name: "Lívia Marques",
    role: "Residente em Araguari",
    content: "O melhor atendimento e cuidado com os pets de Araguari. Equipe super atenciosa e dedicada. Confiança total!",
    avatar: "https://i.pravatar.cc/150?u=livia"
  },
  {
    name: "Karina Ferreira",
    role: "Cliente Satisfeita",
    content: "Melhor lugar de Araguari para levar o seu pet! Atendimento nota 1000, super atenciosos e cuidadosos.",
    avatar: "https://i.pravatar.cc/150?u=karina"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="depoimentos" className="py-24 bg-accent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-secondary font-black tracking-widest uppercase text-sm mb-6 block">Depoimentos Reais</span>
        <h2 className="text-4xl font-black text-white tracking-tighter mb-16 italic">
          O que dizem quem confia na nossa expertise
        </h2>
        
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="glass-card p-10 md:p-16 rounded-[4rem] bg-white/5 border-white/10"
            >
              <Quote className="text-secondary absolute top-10 left-10 opacity-20" size={80} />
              
              <div className="flex justify-center mb-8">
                  {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-secondary fill-secondary" size={20} />
                  ))}
              </div>
              
              <p className="text-xl md:text-2xl text-white font-medium italic mb-12 leading-relaxed tracking-tight">
                "{testimonials[currentIndex].content}"
              </p>
              
              <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <img src={testimonials[currentIndex].avatar} alt={testimonials[currentIndex].name} className="w-20 h-20 rounded-full border-4 border-secondary object-cover" />
                    <div className="absolute -bottom-1 -right-1 bg-secondary text-white p-1 rounded-full border-2 border-accent">
                        <Star size={12} fill="white" />
                    </div>
                  </div>
                  <h4 className="text-white font-black text-xl tracking-tight">{testimonials[currentIndex].name}</h4>
                  <p className="text-secondary font-bold uppercase text-xs tracking-widest">{testimonials[currentIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-6 mt-12">
            <button onClick={prev} className="p-4 bg-white/10 rounded-full text-white hover:bg-secondary transition-all active:scale-90">
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-3 items-center">
              {testimonials.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-secondary w-10' : 'bg-white/20 w-2 hover:bg-white/40'}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-4 bg-white/10 rounded-full text-white hover:bg-secondary transition-all active:scale-90">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
