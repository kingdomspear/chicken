import { motion } from 'motion/react';
import { CalendarRange, Phone, Flame, Clock, Award } from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function Hero() {
  const handleScrollToBooking = () => {
    const bookingElement = document.getElementById('booking-system');
    if (bookingElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="hero-section" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#221f1d] pt-16"
    >
      {/* Background Image Container with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_noodles_1781227189505.jpg"
          alt="현풍닭칼국수 대표 닭칼국수"
          className="w-full h-full object-cover object-center opacity-45 scale-105"
          referrerPolicy="no-referrer"
          id="hero-bg-img"
        />
        {/* Gradients to create focus and elegance */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1816] via-[#1A1816]/75 to-[#1A1816]/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1816]/90 via-transparent to-[#1A1816]/50 z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        
        {/* Tiny Brand Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#C41E3A]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-red-500/20 mb-6 shadow-lg shadow-red-950/20"
          id="hero-badge"
        >
          <Award size={13} className="text-white animate-pulse" />
          <span className="text-[11px] font-sans font-bold tracking-widest text-[#FFFDF9]">
            30년 전통 명가 · 강남 유일 매장
          </span>
        </motion.div>

        {/* Brand Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-3.5"
          id="hero-titles"
        >
          <span className="text-base sm:text-lg font-semibold tracking-wider text-[#EAD8C1] block">
            강남역삼 직장인들이 검증한 단 하나의 칼국수 명가
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight font-serif">
            현풍닭칼국수 <span className="text-[#C41E3A] block sm:inline">강남역삼점</span>
          </h2>
        </motion.div>

        {/* Subhead-line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-[#DFDCDB] max-w-2xl leading-relaxed text-center"
          id="hero-subheadline"
        >
          30년 전통의 삼계탕급 진한 천연 닭 육수와 <br className="hidden sm:inline" />
          매일 아침 매장에서 정성껏 반죽하여 뽑는 극상의 면발을 선사합니다.
        </motion.p>

        {/* Dual Actions CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto min-w-[320px] justify-center px-4"
          id="hero-actions"
        >
          {/* Primary Reservation CTA Button */}
          <button
            id="hero-reserve-btn"
            onClick={handleScrollToBooking}
            className="flex items-center justify-center gap-2 bg-[#C41E3A] hover:bg-[#A3182E] active:scale-[0.98] text-white font-bold text-base px-8 py-4.5 rounded-lg tracking-wide transition-all shadow-xl shadow-[#C41E3A]/25 cursor-pointer w-full sm:w-auto"
          >
            <CalendarRange size={20} />
            점심/저녁 예약하기
          </button>

          {/* Secondary Phone CTA Link */}
          <a
            id="hero-phone-btn"
            href={`tel:${BRANCH_DATA.phone}`}
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 active:scale-[0.98] text-[#FFFDF9] hover:text-white border border-white/20 backdrop-blur-md font-bold text-base px-8 py-4.5 rounded-lg transition-all cursor-pointer w-full sm:w-auto"
          >
            <Phone size={19} className="text-[#EAD8C1]" />
            <span className="hidden xs:inline">전화 문의</span> {BRANCH_DATA.phone}
          </a>
        </motion.div>

        {/* Feature Highlights Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-3 max-w-3xl w-full border-t border-white/10 pt-8"
          id="hero-highlights"
        >
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 mb-2">
              <Flame size={18} className="text-[#C41E3A]" />
            </div>
            <span className="text-white text-xs sm:text-sm font-bold">천연안가 닭육수</span>
            <span className="text-[#A7A39E] text-[10px] mt-0.5">30년 가문의 비법</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 mb-2">
              <Clock size={18} className="text-[#C41E3A]" />
            </div>
            <span className="text-white text-xs sm:text-sm font-bold">쾌속 점심 서빙</span>
            <span className="text-[#A7A39E] text-[10px] mt-0.5">평균 7분 서빙 시스템</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 mb-2">
              <Award size={18} className="text-[#C41E3A]" />
            </div>
            <span className="text-white text-xs sm:text-sm font-bold">자가제면 면발</span>
            <span className="text-[#A7A39E] text-[10px] mt-0.5">매일 반죽 저온숙성</span>
          </div>
        </motion.div>

      </div>

      {/* Elegant Bottom Wave/Curved Edge */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-[#FDFBF7] to-transparent z-10" />
    </section>
  );
}
