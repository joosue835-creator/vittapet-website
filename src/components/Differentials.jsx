import React from 'react';
import { Target, Users, ShieldCheck, Heart, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const differentials = [
  {
    title: 'Atendimento Personalizado',
    desc: 'Foco em resultados e expertise especializada no segmento de medicina animal.',
    icon: <Target className="text-secondary" size={40} />,
  },
  {
    title: 'Ética Profissional',
    desc: 'Qualidade técnica e ética são prioridades inegociáveis sobre questões comerciais.',
    icon: <ShieldCheck className="text-secondary" size={40} />,
  },
  {
    title: 'Resultados Comprovados',
    desc: 'Soluções eficazes que superam as preocupações com custos e prazos.',
    icon: <TrendingUp className="text-secondary" size={40} />,
  },
  {
    title: 'Dedicação e Carinho',
    desc: 'Tratamos cada pet como se fosse parte da nossa própria família.',
    icon: <Heart className="text-secondary" size={40} />,
  },
];

const Differentials = () => {
  return (
    <section id="diferenciais" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3 text-left">
            <span className="text-secondary font-black tracking-widest uppercase text-sm mb-4 block">Diferenciais</span>
            <h2 className="text-4xl font-black text-accent tracking-tighter leading-tight mb-8">
              Por que escolher a expertise da VittaPet?
            </h2>
            <p className="text-gray-600 text-lg mb-8 font-medium">
              Superamos objeções comuns como dúvidas sobre qualidade e prazos através de um acompanhamento próximo e transparente.
            </p>
            <div className="bg-orange-50 p-6 rounded-2xl border-l-4 border-secondary">
                <p className="font-bold text-accent italic font-serif">
                    "Minha promessa é entregar valor real que garante o sucesso e a saúde duradoura do seu pet."
                </p>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {differentials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 border-2 border-gray-50 rounded-3xl hover:border-secondary/20 transition-all flex flex-col items-start gap-4"
              >
                <div className="p-4 bg-secondary/5 rounded-2xl">
                    {item.icon}
                </div>
                <div>
                    <h3 className="text-xl font-black text-accent mb-2 tracking-tighter">{item.title}</h3>
                    <p className="text-gray-500 font-semibold leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
