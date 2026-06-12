import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, X, Check, Heart, Plus } from 'lucide-react';
import { MENU_ITEMS, EXTRA_MENU_ITEMS } from '../data';

export default function MenuPreview() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [favoriteItems, setFavoriteItems] = useState<Record<string, boolean>>({});

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="menu-preview" className="py-24 bg-white relative">
      {/* Subtle Background Elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#C41E3A]/5 rounded-full filter blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#EAD8C1]/10 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16" id="menu-header-flex">
          <div className="max-w-xl" id="menu-header-text">
            <div className="inline-flex items-center gap-1 bg-[#C41E3A]/5 text-[#C41E3A] px-3 py-1 rounded-full text-xs font-bold tracking-widest font-sans uppercase mb-4">
              <Sparkles size={11} className="text-[#C41E3A]" />
              AUTHENTIC TASTE
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight font-serif">
              매일의 활력이 되는 <span className="text-[#C41E3A]">대표 메뉴</span>만 모았습니다
            </h3>
            <p className="mt-3 text-[#666666] text-sm md:text-base">
              아침마다 가마솥을 지키며 우려내는 30년 전통의 온기 깊은 요리. 강남역삼점 특제 비법 양념장과 매운 김치가 곁들여집니다.
            </p>
          </div>
          
          <button
            id="view-all-menu-btn"
            onClick={() => setIsModalOpen(true)}
            className="mt-6 md:mt-0 font-sans font-extrabold text-[#C41E3A] hover:text-[#A3182E] flex items-center gap-2 group cursor-pointer border border-[#C41E3A]/30 hover:border-[#C41E3A] px-5 py-2.5 rounded-lg hover:bg-[#C41E3A]/5 transition-all text-sm self-start md:self-auto"
          >
            전체 메뉴 보기
            <span className="w-5 h-5 rounded-full bg-[#C41E3A] text-white flex items-center justify-center text-[10px] group-hover:scale-110 transition-transform">
              {MENU_ITEMS.length + EXTRA_MENU_ITEMS.length}
            </span>
          </button>
        </div>

        {/* 4 Representative Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="menu-items-grid">
          {MENU_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              id={`menu-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, shadow: '0 12px 20px -3px rgba(0, 0, 0, 0.08)' }}
              className="bg-[#FDFBF7] rounded-xl overflow-hidden border border-[#E5E1D8]/80 flex flex-col h-full group"
            >
              {/* Photo Area */}
              <div className="relative aspect-4/3 overflow-hidden bg-gray-100">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-medium tracking-wide">수제 100% 자가제면</span>
                </div>

                {/* Popular / Best Ribbon Badge */}
                {item.isPopular && (
                  <span className="absolute top-3 left-3 bg-[#C41E3A] text-white text-[10px] font-extrabold px-2.5 py-1 rounded shadow-md z-10 flex items-center gap-1">
                    <Check size={10} strokeWidth={3} className="text-white" />
                    인기 대표
                  </span>
                )}

                {/* Favorite Toggle Button */}
                <button
                  id={`favorite-btn-${idx}`}
                  onClick={(e) => toggleFavorite(item.id, e)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center text-gray-500 hover:text-[#C41E3A] focus:outline-none hover:bg-white transition-colors duration-200"
                >
                  <Heart
                    size={15}
                    className={`transition-colors duration-300 ${
                      favoriteItems[item.id] ? 'fill-[#C41E3A] stroke-[#C41E3A]' : 'stroke-gray-600'
                    }`}
                  />
                </button>
              </div>

              {/* Text Information Description */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold text-[#8B8884] bg-[#F2EDE2] px-2 py-0.5 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-baseline justify-between mb-1">
                  <h4 className="text-lg font-bold text-[#333333] group-hover:text-[#C41E3A] transition-colors font-serif">
                    {item.name}
                  </h4>
                  <span className="text-[#C41E3A] font-extrabold text-lg tracking-tight font-mono whitespace-nowrap ml-2">
                    {item.price}
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-wide text-[#8B8884] uppercase block mb-3.5">
                  {item.englishName}
                </span>

                <p className="text-xs text-[#666666] leading-relaxed flex-grow">
                  {item.description}
                </p>

                {/* Order / Booking Helper link directly in card */}
                <div className="mt-5 pt-4 border-t border-[#F2EDE2] flex items-center justify-between text-xs font-semibold text-[#333333]">
                  <span className="text-[11px] text-[#8B8884]">매운 실비김치 기본제공</span>
                  <button
                    id={`menu-select-btn-${idx}`}
                    onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                    className="flex items-center gap-1 hover:text-[#C41E3A] transition-colors focus:outline-none cursor-pointer text-[#C41E3A]"
                  >
                    <Plus size={12} strokeWidth={3} /> 상세 조리법
                  </button>
                </div>
              </div>

              {/* Collapsible detail box inside card */}
              <AnimatePresence>
                {selectedItem === item.id && (
                  <motion.div
                    id={`detail-box-${idx}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-[#F2EDE2] text-[#333333] text-[11px] px-6 py-4 border-t border-[#E5E1D8]/80 overflow-hidden leading-relaxed animate-fade-in"
                  >
                    <strong>셰프 노트:</strong> 고온고압 기법으로 하루에 세 번 면을 자가제작하며 삼계닭 보양식 원료를 담아내 기운을 채워줍니다. 맛이 짜지 않도록 무염 천연 멸치와 닭뼈 농축 육수를 블렌딩합니다.
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Elegant Full Menu Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Overlay backdrop */}
            <motion.div
              id="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              id="modal-box"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl bg-[#FDFBF7] rounded-2xl overflow-hidden border border-[#E5E1D8] shadow-2xl flex flex-col max-h-[90vh] z-10"
            >
              {/* Header */}
              <div className="bg-[#C41E3A] text-white p-6 relative flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold font-serif">현풍닭칼국수 강남역삼점</h3>
                  <p className="text-xs text-red-100 mt-1">포장/단체주문/전체 메뉴 실시간 가격 테이블</p>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close Modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable menu categories */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-grow" id="modal-menu-scroll">
                
                {/* Section 1: Core Noodles */}
                <div>
                  <h4 className="text-sm font-extrabold text-[#C41E3A] tracking-wider uppercase mb-4 pb-1 border-b border-[#C41E3A]/25 font-sans">
                    대표 명품 면류 (Main Noodles)
                  </h4>
                  <div className="space-y-4">
                    {MENU_ITEMS.map((item) => (
                      <div key={item.id} className="flex justify-between items-start gap-3">
                        <div className="flex-grow">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-bold text-[#333333] text-sm md:text-base font-serif">{item.name}</span>
                            {item.isPopular && <span className="text-[9px] bg-[#C41E3A]/10 text-[#C41E3A] font-bold px-1.5 py-0.5 rounded">베스트</span>}
                          </div>
                          <p className="text-xs text-[#666666] mt-0.5 leading-snug">{item.description}</p>
                        </div>
                        <span className="font-mono font-bold text-[#C41E3A] text-sm md:text-base whitespace-nowrap">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 2: Extra Side Dishes */}
                <div>
                  <h4 className="text-sm font-extrabold text-[#C41E3A] tracking-wider uppercase mb-4 pb-1 border-b border-[#C41E3A]/25 font-sans">
                    풍미 곁들임 & 만두류 (Side Specialties)
                  </h4>
                  <div className="space-y-4">
                    {EXTRA_MENU_ITEMS.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start gap-3">
                        <div className="flex-grow">
                          <span className="font-bold text-[#333333] text-sm md:text-base font-serif">{item.name}</span>
                          <p className="text-xs text-[#666666] mt-0.5 leading-snug">{item.description}</p>
                        </div>
                        <span className="font-mono font-bold text-[#333333] text-sm md:text-base whitespace-nowrap">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3: Summer/Seasonal Special */}
                <div>
                  <h4 className="text-sm font-extrabold text-[#333333] tracking-wider uppercase mb-4 pb-1 border-b border-[#E5E1D8]">
                    여름 계절 특선 (Summer Seasonal Style)
                  </h4>
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="font-bold text-[#333333] text-sm md:text-base font-serif">서리태 자가제면 국수 (고소함 극상)</span>
                      <p className="text-xs text-[#666666] mt-0.5 leading-snug">맷돌로 곱게 갈아내 가루가 전혀 씹히지 않고 크림처럼 고소하고 시원한 100% 한글 서리태 콩물국수</p>
                    </div>
                    <span className="font-mono font-bold text-[#333333] text-sm md:text-base whitespace-nowrap">10,500원</span>
                  </div>
                </div>

                {/* Bottom Guide */}
                <div className="bg-[#F2EDE2] rounded-lg p-4 text-xs text-[#666666] leading-relaxed">
                  💡 <strong>실비김치 경고:</strong> 현풍의 전통 매운 김치는 아주 강력합니다. 매운맛에 약하신 손님들을 위해 달달하고 개운한 <strong>안매운 김치(보통김치)도 준비</strong>되어 있으니 필요시 직원에게 자유롭게 요청해 주십시오.
                </div>
              </div>

              {/* Bottom Quick Action */}
              <div className="p-4 border-t border-[#E5E1D8]/80 bg-[#FFF] flex justify-end gap-3">
                <button
                  id="modal-cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-[#333333] font-semibold text-xs py-2.5 px-4 rounded transition-colors"
                >
                  닫기
                </button>
                <button
                  id="modal-reserve-btn"
                  onClick={() => {
                    setIsModalOpen(false);
                    const bookingElement = document.getElementById('booking-system');
                    if (bookingElement) {
                      bookingElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="bg-[#C41E3A] hover:bg-[#A3182E] text-white font-semibold text-xs py-2.5 px-4 rounded transition-all shadow-md cursor-pointer"
                >
                  메뉴 확인하고 바로 예약하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
