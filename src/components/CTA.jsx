import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-secondary rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-secondary/40"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mt-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mb-48"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8 tracking-tighter">
                Pronto para entregar o melhor cuidado para seu pet?
            </h2>
            <p className="text-xl md:text-2xl text-white/90 font-medium mb-12">
                Nossa equipe de especialistas está pronta para ajudar você a alcançar seus objetivos de saúde animal com suporte especializado e resultados garantidos.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a 
                href="https://wa.me/5534996619191" 
                target="_blank"
                className="btn-white w-full sm:w-auto text-xl"
              >
                Quero Falar com Especialista
                <MessageCircle size={28} className="animate-pulse" />
              </a>
              <div className="flex flex-col items-start bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                <span className="text-white/80 text-sm font-bold uppercase tracking-widest mb-1">Contato Direto</span>
                <span className="text-white font-black text-xl">(34) 99661-9191</span>
              </div>
            </div>
            
            <p className="mt-12 text-white/80 font-bold italic">
                *Atendimento personalizado com foco em resultados e expertise especializada.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
