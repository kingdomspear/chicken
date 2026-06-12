import { motion } from 'motion/react';
import { Instagram, Youtube, Facebook, MessageCircle, Phone, Award } from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  const socialLinks = [
    { id: 'ig', icon: <Instagram size={17} />, label: 'Instagram', url: 'https://instagram.com' },
    { id: 'yt', icon: <Youtube size={17} />, label: 'Youtube', url: 'https://youtube.com' },
    { id: 'fb', icon: <Facebook size={17} />, label: 'Facebook', url: 'https://facebook.com' },
    { id: 'ch', icon: <MessageCircle size={17} />, label: 'KakaoTalk Channel', url: 'https://kakao.com' }
  ];

  return (
    <footer id="footer-section" className="bg-[#1A1816] text-[#A7A39E] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5 items-start justify-between" id="footer-upper">
          
          {/* Logo Brand column */}
          <div className="md:col-span-4 space-y-4" id="footer-brand-col">
            <div className="flex items-center gap-1.5 cursor-pointer self-start" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} id="footer-logo">
              <span className="bg-[#C41E3A] text-white font-extrabold text-sm px-2 py-0.5 rounded-sm tracking-widest uppercase">
                현풍
              </span>
              <span className="text-lg font-extrabold text-[#FFFDF9] tracking-tight font-serif">
                닭칼국수
              </span>
              <span className="text-[9px] font-semibold text-[#C41E3A] border border-[#C41E3A]/40 px-1 py-0.5 rounded ml-1 tracking-wide">강남역삼점</span>
            </div>
            
            <p className="text-xs text-[#8B8884] leading-relaxed max-w-sm">
              천연 발효 저온숙성 면발과 하루 세 번 정성껏 끓이는 진한 닭 보양 육수로 강남역삼 직장인의 든든한 점심과 따뜻한 저너녁 자리를 책임집니다.
            </p>

            {/* Social Icons row */}
            <div className="flex space-x-2.5 pt-1" id="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  id={`social-link-${social.id}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-[#C41E3A] flex items-center justify-center transition-all focus:outline-none"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4" id="footer-links-col">
            <h4 className="text-xs font-bold text-[#FFFDF9] tracking-widest uppercase font-sans">
              QUICK SECTIONS
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button
                  id="foot-link-introduction"
                  onClick={() => handleScrollToId('why-us')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  브랜드 소개 & 왜 현풍인가
                </button>
              </li>
              <li>
                <button
                  id="foot-link-menu-preview"
                  onClick={() => handleScrollToId('menu-preview')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  시그니처 대표 메뉴 리스트
                </button>
              </li>
              <li>
                <button
                  id="foot-link-reviews"
                  onClick={() => handleScrollToId('customer-reviews')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  고객들이 직접 쓴 매장 후기
                </button>
              </li>
              <li>
                <button
                  id="foot-link-booking-ctr"
                  onClick={() => handleScrollToId('booking-system')}
                  className="hover:text-white transition-colors cursor-pointer text-left font-bold text-[#C41E3A]"
                >
                  모바일 우선대기 예약 시스템
                </button>
              </li>
            </ul>
          </div>

          {/* Location details summary column */}
          <div className="md:col-span-5 space-y-4" id="footer-info-col">
            <h4 className="text-xs font-bold text-[#FFFDF9] tracking-widest uppercase font-sans">
              BRANCH METRICS
            </h4>
            <div className="space-y-2 text-xs text-[#8B8884]">
              <p>
                <strong className="text-gray-300">주소:</strong> {BRANCH_DATA.address}
              </p>
              <p>
                <strong className="text-gray-300">문의/예약 직통 번호:</strong> {BRANCH_DATA.phone}
              </p>
              <p>
                <strong className="text-gray-300">사업자 등록번호:</strong> 120-11-21183 | <strong className="text-gray-300">대표 가맹자:</strong> 박상혁
              </p>
              <div className="flex items-center gap-1.5 p-2 bg-white/5 rounded mt-2.5 max-w-sm">
                <Award size={12} className="text-[#C41E3A]" />
                <span className="text-[10px] text-gray-400 font-semibold leading-none">
                  본 페이지는 현풍닭칼국수 강남역삼점의 공식 가맹 홍보용 랜딩페이지입니다.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#5C5A56]" id="footer-bottom">
          <p>© {currentYear} {BRANCH_DATA.name}. All Rights Reserved. Powered by Antigravity Design.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0 font-medium">
            <a href="#" className="hover:text-gray-300">개인정보 처리방침</a>
            <span className="text-gray-800">|</span>
            <a href="#" className="hover:text-gray-300">이용약관</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
