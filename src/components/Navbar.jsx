import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import logoImg from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#inicio" className="flex-shrink-0 flex items-center transition-all duration-500 hover:scale-105 active:scale-95">
            <div className={`transition-all duration-500 p-1 md:p-2 rounded-2xl bg-white ${scrolled ? 'shadow-lg scale-90' : 'shadow-2xl scale-110'}`}>
              <img 
                src={logoImg} 
                alt="VittaPet Logo" 
                className="h-10 md:h-14 object-contain" 
              />
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-semibold transition-colors hover:text-secondary ${scrolled ? 'text-accent' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5534996619191" 
              target="_blank" 
              className={`bg-secondary text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-secondary/20`}
            >
              <MessageCircle size={18} />
              Quero Tirar Dúvidas
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center lg:px-8">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-accent' : 'text-white'} p-2`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute w-full bg-white shadow-2xl transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 py-6' : 'max-h-0'
        }`}
      >
        <div className="px-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-accent font-bold text-lg hover:text-secondary"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/5534996619191"
            target="_blank"
            className="w-full bg-secondary text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} />
            Quero Tirar Dúvidas
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
