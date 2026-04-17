import React from 'react';
import { 
  Stethoscope, 
  Activity, 
  Bed, 
  Clock, 
  Droplets, 
  ShoppingBag, 
  HeartPulse,
  ArrowUpRight,
  ShieldCheck,
  Star
} from 'lucide-react';
import { motion } from 'framer-motion';
import petshopDetailImg from '../assets/petshop_detail.png';

// Import services images
import consultasImg from '../assets/services/consultas.png';
import cirurgiasImg from '../assets/services/cirurgias.png';
import internacaoImg from '../assets/services/internacao.png';
import ecgImg from '../assets/services/ecg.png';
import plantaoImg from '../assets/services/plantao.png';
import banhotosaImg from '../assets/services/banhotosa.png';

const services = [
  {
    title: 'Consultas Especializadas',
    desc: 'Atendimento veterinário completo para diagnósticos precisos e cuidados preventivos.',
    icon: <Stethoscope size={24} />,
    image: consultasImg,
    color: 'bg-blue-600',
  },
  {
    title: 'Cirurgias Gerais',
    desc: 'Procedimentos cirúrgicos realizados com a máxima segurança técnica e protocolos modernos.',
    icon: <Activity size={24} />,
    image: cirurgiasImg,
    color: 'bg-red-600',
  },
  {
    title: 'Internações 24h',
    desc: 'Monitoramento constante e suporte intensivo para uma recuperação rápida e segura.',
    icon: <Bed size={24} />,
    image: internacaoImg,
    color: 'bg-emerald-600',
  },
  {
    title: 'Eletrocardiograma',
    desc: 'Exames detalhados para garantir a saúde cardíaca do seu melhor amigo.',
    icon: <HeartPulse size={24} />,
    image: ecgImg,
    color: 'bg-purple-600',
  },
  {
    title: 'Atendimento de Plantão',
    desc: 'Estamos prontos para atender emergências a qualquer hora do dia ou da noite.',
    icon: <Clock size={24} />,
    image: plantaoImg,
    color: 'bg-orange-600',
  },
  {
    title: 'Banho & Tosa com Carinho',
    desc: 'Estética animal com produtos de alta qualidade e carinho em cada detalhe.',
    icon: <Droplets size={24} />,
    image: banhotosaImg,
    color: 'bg-cyan-600',
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-secondary font-black tracking-widest uppercase text-sm mb-4 block underline decoration-accent decoration-4 underline-offset-8">Especialidades Visual</span>
            <h2 className="text-4xl md:text-5xl font-black text-accent tracking-tighter italic">
              Soluções Especializadas para a <br/> Saúde e Bem-estar do seu Pet
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group border border-gray-100 flex flex-col h-full"
            >
              <div className="h-60 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className={`absolute top-4 right-4 ${service.color} text-white p-3 rounded-2xl shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform`}>
                    {service.icon}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-black text-accent mb-4 tracking-tighter italic group-hover:text-secondary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-medium mb-8 flex-grow">
                  {service.desc}
                </p>
                <div className="pt-6 border-t border-gray-50">
                    <a 
                    href="https://wa.me/5534996619191" 
                    target="_blank"
                    className="flex items-center justify-between text-accent hover:text-secondary font-black uppercase tracking-tighter transition-all group/link"
                    >
                    <span>Agendar Agora</span>
                    <div className="bg-gray-100 p-2 rounded-full group-hover/link:bg-secondary group-hover/link:text-white transition-all">
                        <ArrowUpRight size={20} />
                    </div>
                    </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pet Shop Highlight Section */}
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-accent rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center border border-white/5"
        >
            <div className="lg:w-1/2 p-12 lg:p-16">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-secondary p-1.5 rounded-full">
                        <ShoppingBag size={20} className="text-white" />
                    </div>
                    <span className="text-secondary font-black tracking-widest uppercase text-sm">Pet Shop Premium</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight tracking-tighter italic">
                    O Melhor para o seu <br className="hidden sm:block" /> melhor amigo.
                </h2>
                <p className="text-gray-300 text-lg mb-10 leading-relaxed font-medium">
                    Oferecemos as melhores marcas de ração como a Premier Pet, brinquedos interativos e acessórios premium selecionados para garantir a diversão e a saúde do seu pet.
                </p>
                <div className="flex flex-wrap gap-4 mb-10">
                    {["Rações Premium", "Brinquedos", "Acessórios", "Farmácia"].map((tag, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-white font-bold text-sm tracking-tight flex items-center gap-2">
                            <Star size={14} className="text-secondary fill-secondary" />
                            {tag}
                        </div>
                    ))}
                </div>
                <a 
                  href="https://wa.me/5534996619191" 
                  target="_blank"
                  className="btn-primary inline-flex group"
                >
                    Conferir Disponibilidade
                    <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
            </div>
            <div className="lg:w-1/2 h-96 lg:h-full relative overflow-hidden">
                <img 
                    src={petshopDetailImg} 
                    alt="Pet Shop Premium VittaPet" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-accent/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 right-6 bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-4">
                    <div className="bg-emerald-50 p-2 rounded-full">
                        <ShieldCheck className="text-emerald-500" size={24} />
                    </div>
                    <div className="pr-4 border-r border-gray-100">
                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-0.5 whitespace-nowrap">Produtos de Alta Qualidade</p>
                        <p className="font-bold text-accent italic tracking-tight whitespace-nowrap">Qualidade técnica inegociável</p>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
