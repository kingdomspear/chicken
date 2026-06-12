import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, CalendarRange } from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-sm border-b border-[#E5E1D8]/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="cursor-pointer flex flex-col group font-serif"
            id="logo-container"
          >
            <div className="flex items-center gap-1.5">
              <span className="bg-[#C41E3A] text-white font-bold text-lg px-2 py-0.5 rounded-sm tracking-widest transition-transform group-hover:scale-105">
                현풍
              </span>
              <h1 className="text-xl md:text-2xl font-black text-[#333333] tracking-tight font-serif">
                닭칼국수
              </h1>
            </div>
            <span className="text-[10px] font-sans tracking-widest text-[#C41E3A] font-bold mt-0.5 uppercase">
              GANGNAM YEOKSAM · 강남역삼점
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 font-medium text-[#555555]" id="desktop-nav">
            <button
              id="nav-menu"
              onClick={() => scrollToSection('why-us')}
              className="hover:text-[#C41E3A] transition-colors cursor-pointer text-sm font-sans"
            >
              소개
            </button>
            <button
              id="nav-why-us"
              onClick={() => scrollToSection('menu-preview')}
              className="hover:text-[#C41E3A] transition-colors cursor-pointer text-sm font-sans"
            >
              대표메뉴
            </button>
            <button
              id="nav-reviews"
              onClick={() => scrollToSection('customer-reviews')}
              className="hover:text-[#C41E3A] transition-colors cursor-pointer text-sm font-sans"
            >
              고객리뷰
            </button>
            <button
              id="nav-location"
              onClick={() => scrollToSection('location-info')}
              className="hover:text-[#C41E3A] transition-colors cursor-pointer text-sm font-sans"
            >
              위치안내
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4" id="header-ctas">
            <a
              id="phone-cta"
              href={`tel:${BRANCH_DATA.phone}`}
              className="flex items-center gap-1.5 text-xs text-[#555555] hover:text-[#C41E3A] bg-white/80 px-3 py-1.5 rounded-full border border-[#E5E1D8]/80 transition-all hover:bg-[#F2EDE2]"
            >
              <Phone size={13} className="text-[#C41E3A]" />
              <span className="font-mono font-semibold">{BRANCH_DATA.phone}</span>
            </a>
            <button
              id="header-reserve"
              onClick={() => scrollToSection('booking-system')}
              className="flex items-center gap-1.5 bg-[#C41E3A] text-white hover:bg-[#A3182E] px-4 py-2 rounded-md font-semibold text-xs tracking-wide transition-all shadow-md shadow-[#C41E3A]/10 hover:shadow-[#C41E3A]/25 cursor-pointer"
            >
              <CalendarRange size={14} />
              간편 예약하기
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2" id="mobile-menu-actions">
            <a 
              id="mobile-phone-call"
              href={`tel:${BRANCH_DATA.phone}`} 
              className="p-2 text-[#C41E3A] bg-[#C41E3A]/5 rounded-full hover:bg-[#C41E3A]/10 transition-colors"
            >
              <Phone size={18} />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#333333] hover:text-[#C41E3A] rounded-md transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-[#FDFBF7]/98 border-b border-[#E5E1D8] shadow-lg absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4 flex flex-col">
              <button
                id="mob-nav-why-us"
                onClick={() => scrollToSection('why-us')}
                className="text-left text-base font-semibold py-2 border-b border-[#E5E1D8]/30 text-[#333333] hover:text-[#C41E3A] transition-colors"
              >
                소개
              </button>
              <button
                id="mob-nav-menu"
                onClick={() => scrollToSection('menu-preview')}
                className="text-left text-base font-semibold py-2 border-b border-[#E5E1D8]/30 text-[#333333] hover:text-[#C41E3A] transition-colors"
              >
                대표메뉴
              </button>
              <button
                id="mob-nav-reviews"
                onClick={() => scrollToSection('customer-reviews')}
                className="text-left text-base font-semibold py-2 border-b border-[#E5E1D8]/30 text-[#333333] hover:text-[#C41E3A] transition-colors"
              >
                고객리뷰
              </button>
              <button
                id="mob-nav-location"
                onClick={() => scrollToSection('location-info')}
                className="text-left text-base font-semibold py-2 border-b border-[#E5E1D8]/30 text-[#333333] hover:text-[#C41E3A] transition-colors"
              >
                위치안내
              </button>
              
              <div className="pt-4 flex flex-col gap-3">
                <a
                  id="mob-call-cta"
                  href={`tel:${BRANCH_DATA.phone}`}
                  className="flex items-center justify-center gap-2 bg-[#F2EDE2] border border-[#E2DDD0] text-[#333333] font-semibold py-3 px-4 rounded-md text-sm cursor-pointer"
                >
                  <Phone size={16} className="text-[#C41E3A]" />
                  전화 문의하기 ({BRANCH_DATA.phone})
                </a>
                <button
                  id="mob-reserve-cta"
                  onClick={() => scrollToSection('booking-system')}
                  className="flex items-center justify-center gap-2 bg-[#C41E3A] text-white font-semibold py-3 px-4 rounded-md text-sm hover:bg-[#A3182E] transition-colors cursor-pointer"
                >
                  <CalendarRange size={16} />
                  간편 모바일 예약
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
