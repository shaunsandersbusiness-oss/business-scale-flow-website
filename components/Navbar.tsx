import React, { useState, useEffect } from 'react';
import Button from './Button';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-white tracking-tight cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          Business Scale Flow<span className="text-brand-purple">.</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#system" className="text-zinc-300 hover:text-white transition-colors text-sm font-medium">The System</a>
          <a href="#results" className="text-zinc-300 hover:text-white transition-colors text-sm font-medium">Results</a>
          <a href="#faq" className="text-zinc-300 hover:text-white transition-colors text-sm font-medium">FAQ</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button variant="primary" className="py-2 px-6 text-sm" onClick={() => document.getElementById('audit')?.scrollIntoView({behavior: 'smooth'})}>
            Book Audit
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-b border-zinc-800 p-4 md:hidden flex flex-col space-y-4 shadow-2xl">
          <a href="#system" className="text-zinc-300 hover:text-white block py-2" onClick={() => setMobileMenuOpen(false)}>The System</a>
          <a href="#results" className="text-zinc-300 hover:text-white block py-2" onClick={() => setMobileMenuOpen(false)}>Results</a>
          <a href="#faq" className="text-zinc-300 hover:text-white block py-2" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <Button variant="primary" fullWidth onClick={() => { setMobileMenuOpen(false); document.getElementById('audit')?.scrollIntoView({behavior: 'smooth'}); }}>
            Book Audit
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;