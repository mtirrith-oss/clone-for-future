import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, User, LogIn } from 'lucide-react';

const navLinks = [
  { name: 'Comptes', href: '#' },
  { name: 'Cartes', href: '#' },
  { name: 'Crédits', href: '#' },
  { name: 'Épargne', href: '#' },
  { name: 'Assurances', href: '#' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'
      }`}
    >
      <nav className="bnpp-container flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-bnpp-green-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg leading-none">B</span>
          </div>
          <span className={`font-bold tracking-tight text-bnpp-green-primary transition-all ${scrolled ? 'text-xl' : 'text-2xl'}`}>
            BNP Paribas
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-bnpp-text-primary hover:text-bnpp-green-primary transition-colors flex items-center gap-1"
            >
              {link.name}
              <ChevronDown size={14} />
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className="flex items-center gap-2 text-sm font-medium text-bnpp-text-primary hover:text-bnpp-green-primary transition-colors group">
            <LogIn size={18} className="group-hover:translate-x-1 transition-transform" />
            Connexion
          </button>
          <button className="btn-primary flex items-center gap-2">
             Ouvrir un compte
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-bnpp-text-primary"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-[60px] bg-white z-40 lg:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-semibold text-bnpp-text-primary border-b border-bnpp-border pb-4"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-4">
                <button className="btn-secondary w-full py-4 text-lg">Connexion</button>
                <button className="btn-primary w-full py-4 text-lg">Ouvrir un compte</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
