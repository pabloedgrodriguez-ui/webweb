import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Features from './components/Features';
import AlumSection from './components/AlumSection';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import WhatsAppButton from './components/WhatsAppButton';
import Testimonials from './components/Testimonials';
import Technology from './components/Technology';
import DemoModal from './components/DemoModal';
import DigitalFlyerBanner from './components/DigitalFlyerBanner';
import AristaDigitalPage from './components/AristaDigitalPage';

const App: React.FC = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [activeView, setActiveView] = useState<'software' | 'digital'>(() => {
    if (typeof window !== 'undefined' && window.location.pathname.includes('arista-digital')) {
      return 'digital';
    }
    return 'software';
  });

  useEffect(() => {
    const handlePopState = () => {
      setActiveView(window.location.pathname.includes('arista-digital') ? 'digital' : 'software');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const isDigital = activeView === 'digital';
    document.title = isDigital
      ? 'Arista Digital | Diseño Web y Marketing para Aberturas de Aluminio'
      : 'Software para Aberturas de Aluminio | Arista Studio';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        isDigital
          ? 'Diseño de páginas web, catálogo online, redes sociales y publicidad en Google y Meta Ads para empresas de aberturas de aluminio en Mendoza, San Juan y San Luis.'
          : 'Calculá presupuestos, descuentos y cortes de perfiles (Módena, A30, RPT) para tu empresa de aberturas de aluminio en Mendoza, San Juan y San Luis. 1° mes 50% OFF.'
      );
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        isDigital ? 'https://www.aristastudio.com.ar/arista-digital' : 'https://www.aristastudio.com.ar/'
      );
    }
  }, [activeView]);

  const navigateTo = (view: 'software' | 'digital') => {
    setActiveView(view);
    const targetPath = view === 'digital' ? '/arista-digital' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDemo = () => setIsDemoOpen(true);
  const closeDemo = () => setIsDemoOpen(false);

  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-arista/30 selection:text-arista-dark">
      
      <Navbar 
        onOpenDemo={openDemo} 
        activeView={activeView} 
        onSelectView={navigateTo} 
      />
      
      <main>
        {activeView === 'software' ? (
          <>
            <Hero onOpenDemo={openDemo} />
            <Problem />
            <Features />
            <AlumSection onOpenDemo={openDemo} />
            <DigitalFlyerBanner onNavigateToDigital={() => navigateTo('digital')} />
            <Pricing onOpenDemo={openDemo} />
            <FAQ />
          </>
        ) : (
          <AristaDigitalPage 
            onBackToSoftware={() => navigateTo('software')}
            onOpenDemo={openDemo}
          />
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 py-20 text-center text-sm border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
            <div className="flex items-baseline cursor-pointer" onClick={() => { setActiveView('software'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <span className="text-white font-extrabold text-3xl tracking-tighter drop-shadow-[2px_2px_0px_rgba(251,146,60,0.3)]">ARISTA</span>
              <span className="text-arista font-light text-3xl tracking-tighter">ESTUDIO</span>
              <span className="text-arista-muted font-bold text-[11px] tracking-[0.3em] ml-4">ALUM & DIGITAL</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8">
              <button 
                onClick={() => navigateTo('software')}
                className="text-[11px] font-bold text-white/60 hover:text-arista uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Software ALUM
              </button>
              <button 
                onClick={() => navigateTo('digital')}
                className="text-[11px] font-bold text-arista hover:text-white uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Arista Digital (Web & Redes)
              </button>
              <a href="#precios" onClick={() => navigateTo('software')} className="text-[11px] font-bold text-white/60 hover:text-arista uppercase tracking-[0.2em] transition-colors">Precios</a>
              <button onClick={openDemo} className="text-[11px] font-bold text-white/60 hover:text-arista uppercase tracking-[0.2em] transition-colors cursor-pointer">Contacto</button>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-white/30 text-xs font-medium max-w-md text-center md:text-left">
              © 2026 ARISTASTUDIO. Software técnico y agencia digital para la industria del vidrio y aluminio en Argentina.
            </p>
            <div className="flex gap-8">
              <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">Hecho en Argentina</span>
              <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">v2.9.0</span>
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
      
      <DemoModal isOpen={isDemoOpen} onClose={closeDemo} />

    </div>
  );
};

export default App;