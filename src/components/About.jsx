import React from 'react';
import { CheckCircle2, Award, Users, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import facadeImg from '../assets/facade.png';

const About = () => {
  const stats = [
    { icon: <Calendar className="text-secondary" />, label: 'Anos de Experiência', value: '10+' },
    { icon: <Users className="text-secondary" />, label: 'Pets Atendidos', value: '5k+' },
    { icon: <Award className="text-secondary" />, label: 'Especialistas', value: '15+' },
  ];

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-black tracking-widest uppercase text-sm mb-4 block underline decoration-secondary/30 decoration-4 underline-offset-8">Sobre a VittaPet</span>
            <h2 className="text-4xl md:text-5xl font-black text-accent mb-8 tracking-tighter leading-tight">
              Qualidade e relacionamento duradouro são fundamentais para o sucesso.
            </h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium">
              <p>
                A VittaPet nasceu da paixão de profissionais dedicados em oferecer o que há de mais moderno e humano na medicina veterinária em Araguari. Liderada pela expertise da nossa equipe especializada, nossa jornada é guiada pelo compromisso inegociável com a ética e a excelência técnica.
              </p>
              <p>
                Acreditamos que cada pet merece um atendimento personalizado que foque na prevenção e no bem-estar contínuo. Nossa infraestrutura de ponta e equipe focada em resultados garantem que as expectativas de nossos clientes sejam sempre superadas.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col p-4 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm transition-transform hover:-translate-y-1">
                  <span className="text-3xl font-black text-accent mb-1">{stat.value}</span>
                  <span className="text-gray-500 font-bold text-sm tracking-tight">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/5 rounded-full blur-[100px] -z-10"></div>
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-accent/20 group">
              <img 
                src={facadeImg} 
                alt="Fachada Moderna VittaPet" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/20">
                <div className="flex items-center gap-3 mb-2">
                    <div className="bg-secondary p-1.5 rounded-full">
                        <MapPin size={18} className="text-white" />
                    </div>
                    <span className="font-black text-accent tracking-tighter">Referência em Araguari</span>
                </div>
                <p className="text-gray-600 text-sm font-bold">
                    Infraestrutura completa para diagnósticos, cirurgias e pet shop premium no coração da cidade.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
