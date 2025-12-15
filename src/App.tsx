import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { ContactPage } from './components/ContactPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Toaster } from './components/ui/sonner';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BlogIndex } from './components/Blog/BlogIndex';
import { PostPage } from './components/Blog/PostPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Set favicon
  useEffect(() => {
    // Create SVG favicon with the logo
    const svg = `
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="24" rx="4" fill="url(#grad)"/>
        <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" fill="white" stroke="white" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#dc2626;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#ea580c;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#f97316;stop-opacity:1" />
          </linearGradient>
        </defs>
      </svg>
    `;
    
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    
    // Update or create favicon link
    let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = url;
    
    return () => URL.revokeObjectURL(url);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
          
          <Routes>
            <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onNavigate={handleNavigate} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:slug" element={<PostPage />} />
          </Routes>
          
          <Footer onNavigate={handleNavigate} />
          
          <FloatingWhatsApp />
          
          <Toaster position="top-right" richColors />
        </div>
      </Router>
    </HelmetProvider>
  );
}