import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { motion, AnimatePresence } from 'motion/react';
import { LogoIcon } from './LogoIcon';
import { useNavigate, useLocation } from 'react-router-dom';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLocalNavigate = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'backdrop-blur-lg bg-white/80 shadow-lg border-b border-white/20'
            : 'backdrop-blur-sm bg-white/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => handleLocalNavigate('/')}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] p-2.5 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <LogoIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl text-[#0f172a] tracking-tight">
                  Come Online
                </span>
                <span className="text-sm sm:text-base bg-gradient-to-r from-[#dc2626] via-[#ea580c] to-[#f97316] bg-clip-text text-transparent">
                  Electricals
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleLocalNavigate(link.path)}
                  className={`relative px-3 py-2 transition-colors duration-300 ${
                    isActive(link.path)
                      ? 'text-[#dc2626]'
                      : 'text-[#0f172a] hover:text-[#dc2626]'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#dc2626] to-[#f97316]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
              <Button
                onClick={() => handleLocalNavigate('/contact')}
                className="bg-gradient-to-r from-[#dc2626] to-[#f97316] hover:from-[#b91c1c] hover:to-[#ea580c] text-white shadow-lg"
              >
                Get Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#0f172a] hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 right-0 bottom-0 w-full sm:w-80 bg-white/95 backdrop-blur-lg shadow-2xl z-40 md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleLocalNavigate(link.path)}
                  className={`text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-[#dc2626] to-[#f97316] text-white'
                      : 'text-[#0f172a] hover:bg-gray-100'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <Button
                onClick={() => handleLocalNavigate('/contact')}
                className="bg-gradient-to-r from-[#dc2626] to-[#f97316] hover:from-[#b91c1c] hover:to-[#ea580c] text-white shadow-lg mt-4"
              >
                Get Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
