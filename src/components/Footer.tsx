import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { LogoIcon } from './LogoIcon';
import { useNavigate } from 'react-router-dom';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  // Update local navigation to use React Router
  const handleLocalNavigate = (page: string) => {
    navigate(`/${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onNavigate(page);
  };

  const footerLinks = [
    { name: 'Home', page: 'home' },
    { name: 'About', page: 'about' },
    { name: 'Services', page: 'services' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-[#dc2626] via-[#ea580c] to-[#f97316] p-2.5 rounded-xl shadow-lg">
                <LogoIcon className="w-8 h-8 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg tracking-tight">Come Online</span>
                <span className="text-sm bg-gradient-to-r from-[#dc2626] via-[#ea580c] to-[#f97316] bg-clip-text text-transparent">Electricals</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted partner for all electrical solutions. Professional, reliable, and innovative.
            </p>
            <div className="flex gap-4">
              <a href="https://web.facebook.com/people/Come-online-Electricals/100076234602408/" className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-[#dc2626] hover:to-[#f97316] transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              {/* <a href="#" className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-[#dc2626] hover:to-[#f97316] transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-[#dc2626] hover:to-[#f97316] transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-[#dc2626] hover:to-[#f97316] transition-all">
                <Linkedin className="w-5 h-5" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => handleLocalNavigate(link.page)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Residential Electrical</li>
              <li>Commercial Solutions</li>
              <li>Industrial Services</li>
              <li>Emergency Repairs</li>
              <li>Consultancy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="bg-gradient-to-r from-[#dc2626] to-[#f97316] bg-clip-text text-transparent mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[#dc2626] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  BV46 Zipline ST<br />
                  WS-632-9170
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-[#dc2626] flex-shrink-0" />
                <a href="tel:0240159563" className="text-gray-400 hover:text-white transition-colors">
                  0240159563
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-[#dc2626] flex-shrink-0" />
                <a href="mailto:comeonlinegh@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                  comeonlinegh@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex justify-center items-center">
            <p className="text-gray-400 text-sm">
              {currentYear} Come Online Electricals. All rights reserved. Powered by Larnis Technologies.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
