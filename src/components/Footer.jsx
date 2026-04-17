import React from 'react';
import { 
  Instagram, 
  Facebook, 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  MessageCircle,
  MessageSquareShare
} from 'lucide-react';
import logoImg from '../assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Col */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="bg-white p-2 rounded-2xl shadow-xl inline-block">
                <img src={logoImg} alt="VittaPet Logo" className="h-16 object-contain" />
              </div>
            </div>
            <p className="text-gray-400 font-medium leading-relaxed italic">
              Entregar resultados excepcionais que superam expectativas e geram valor real para nossos clientes e seus pets.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/vittapet2022" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-secondary hover:text-white transition-all">
                <Instagram size={24} />
              </a>
              <a href="https://www.facebook.com/people/vittapet2022/100081928884368/" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-secondary hover:text-white transition-all">
                <Facebook size={24} />
              </a>
              <a href="https://www.threads.com/@vittapet2022" target="_blank" className="p-3 bg-white/5 rounded-xl hover:bg-secondary hover:text-white transition-all">
                <MessageSquareShare size={24} />
              </a>
            </div>
          </div>

          {/* Links Col */}
          <div>
            <h4 className="text-xl font-black mb-8 tracking-tighter">Navegação</h4>
            <ul className="space-y-4 text-gray-400 font-bold">
              <li><a href="#inicio" className="hover:text-secondary transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-secondary transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-secondary transition-colors">Serviços</a></li>
              <li><a href="#diferenciais" className="hover:text-secondary transition-colors">Diferenciais</a></li>
              <li><a href="#depoimentos" className="hover:text-secondary transition-colors">Depoimentos</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-xl font-black mb-8 tracking-tighter">Contato</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <Phone className="text-secondary shrink-0" size={24} />
                <div>
                  <span className="block text-sm font-black text-gray-500 uppercase tracking-widest">WhatsApp</span>
                  <a href="https://wa.me/5534996619191" target="_blank" className="font-bold text-lg hover:text-secondary">(34) 99661-9191</a>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <Mail className="text-secondary shrink-0" size={24} />
                <div>
                  <span className="block text-sm font-black text-gray-500 uppercase tracking-widest">E-mail</span>
                  <a href="mailto:vittapet2022@gmail.com" className="font-bold text-lg hover:text-secondary">vittapet2022@gmail.com</a>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <Clock className="text-secondary shrink-0" size={24} />
                <div>
                  <span className="block text-sm font-black text-gray-500 uppercase tracking-widest">Funcionamento</span>
                  <span className="font-bold text-lg">Aberto 24 horas</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Location Col */}
          <div>
            <h4 className="text-xl font-black mb-8 tracking-tighter">Localização</h4>
            <div className="flex gap-4 items-start mb-8">
              <MapPin className="text-secondary shrink-0" size={24} />
              <p className="font-bold text-gray-400 italic">
                Rua Quinca Mariano 41 centro,<br />
                Araguari 38440-065
              </p>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Rua+Quinca+Mariano+41+centro+Araguari+38440-065" 
              target="_blank"
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-xl font-black uppercase text-sm tracking-tighter hover:bg-white hover:text-accent transition-all"
            >
              Abrir no Google Maps
            </a>
          </div>

        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 font-bold text-sm">
          <p>© {currentYear} VittaPet. Medicina e saúde/Clínica Veterinária.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
