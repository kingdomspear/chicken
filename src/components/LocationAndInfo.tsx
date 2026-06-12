import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Phone, Info, Compass, ShieldAlert, BadgeCheck, ExternalLink } from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function LocationAndInfo() {
  const [activeTab, setActiveTab] = useState<'info' | 'transit'>('info');

  // Naver and Kakao deep link queries built dynamically
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(BRANCH_DATA.name)}`;
  const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(BRANCH_DATA.name)}`;

  return (
    <section id="location-info" className="py-24 bg-[#FDFBF7] border-t border-[#E5E1D8]/50 relative overflow-hidden">
      
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EAD8C1]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-xl mx-auto mb-16" id="location-header">
          <span className="inline-flex items-center gap-1 bg-[#C41E3A]/5 text-[#C41E3A] px-3 py-1 rounded-full text-xs font-bold tracking-widest font-sans uppercase mb-4">
            <MapPin size={11} className="text-[#C41E3A]" />
            FIND OUR STORE
          </span>
          <h3 className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight font-serif">
            찾아오시는 길 & <span className="text-[#C41E3A]">영업 정보</span>
          </h3>
          <p className="mt-3 text-[#666666] text-sm md:text-base">
            역삼역 3번 출구 도보 3분 거리. 골목길에 진입하시면 큼지막한 전통 기와지붕 간판이 여러분을 반깁니다.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="location-grid">
          
          {/* Left Side: Modern Interactive Info Board (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between" id="location-info-left">
            <div className="bg-white rounded-3xl border border-[#E5E1D8] p-6 sm:p-8 space-y-6 flex-grow shadow-sm">
              
              {/* Tabs for detailed directions */}
              <div className="flex border-b border-[#F2EDE2] pb-0.5">
                <button
                  id="tab-info"
                  onClick={() => setActiveTab('info')}
                  className={`flex-1 pb-3 text-sm font-extrabold text-center border-b-2 font-sans transition-colors cursor-pointer ${
                    activeTab === 'info'
                      ? 'border-[#C41E3A] text-[#C41E3A]'
                      : 'border-transparent text-[#8B8884] hover:text-[#333333]'
                  }`}
                >
                  기본 위치 & 연락처
                </button>
                <button
                  id="tab-transit"
                  onClick={() => setActiveTab('transit')}
                  className={`flex-1 pb-3 text-sm font-extrabold text-center border-b-2 font-sans transition-colors cursor-pointer ${
                    activeTab === 'transit'
                      ? 'border-[#C41E3A] text-[#C41E3A]'
                      : 'border-transparent text-[#8B8884] hover:text-[#333333]'
                  }`}
                >
                  대중교통 & 도보 가이드
                </button>
              </div>

              {/* Dynamic Content */}
              <div className="space-y-6" id="location-tab-content">
                {activeTab === 'info' ? (
                  <div className="space-y-5">
                    {/* Address Block */}
                    <div className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-[#C41E3A]/5 flex items-center justify-center text-[#C41E3A] flex-shrink-0">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <span className="text-xs text-[#8B8884] font-bold">도로명/지번 주소</span>
                        <h4 className="text-sm font-bold text-[#333333] mt-0.5 leading-snug font-serif">
                          {BRANCH_DATA.address}
                        </h4>
                        <p className="text-xs text-[#666666] mt-1">테헤란로22길 12 1층 (역삼동 736-54)</p>
                      </div>
                    </div>

                    {/* Hours Block */}
                    <div className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-[#C41E3A]/5 flex items-center justify-center text-[#C41E3A] flex-shrink-0">
                        <Clock size={16} />
                      </div>
                      <div className="space-y-2">
                        <span className="text-xs text-[#8B8884] font-bold block">영업 시간</span>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#555555]">
                          <span className="font-semibold text-[#8B8884]">평일 영업</span>
                          <span className="font-bold">{BRANCH_DATA.hours.weekdays}</span>
                          <span className="font-semibold text-[#8B8884]">주말/공휴일</span>
                          <span className="font-bold">{BRANCH_DATA.hours.weekends}</span>
                          <span className="font-semibold text-[#8B8884]">브레이크 타임</span>
                          <span className="font-semibold text-[#C41E3A]">{BRANCH_DATA.hours.breakTime}</span>
                          <span className="font-semibold text-[#8B8884]">라스트 오더</span>
                          <span className="font-bold">{BRANCH_DATA.hours.lastOrder}</span>
                        </div>
                      </div>
                    </div>

                    {/* Tel Block */}
                    <div className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-[#C41E3A]/5 flex items-center justify-center text-[#C41E3A] flex-shrink-0">
                        <Phone size={16} />
                      </div>
                      <div>
                        <span className="text-xs text-[#8B8884] font-bold">매장 연락처</span>
                        <h4 className="text-base font-extrabold text-[#333333] font-mono mt-0.5">
                          <a href={`tel:${BRANCH_DATA.phone}`} className="hover:text-[#C41E3A] transition-colors">{BRANCH_DATA.phone}</a>
                        </h4>
                        <p className="text-xs text-[#666666] mt-1">전화 예약, 단체 대관, 포장 문의 대환영</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 text-xs leading-relaxed text-[#555555]">
                    <div>
                      <span className="font-extrabold text-[#C41E3A] block mb-1">🚇 지하철 이용 시 (도보 3분)</span>
                      <p>2호선 수인분당선 <strong>역삼역 3번 출구</strong>로 나오신 뒤 투썸플레이스 뒷골목(테헤란로22길)으로 약 180m 직진하십시오. GS25 삼거리에서 좌회전 후 30m 앞에 위치하고 있습니다.</p>
                    </div>

                    <div>
                      <span className="font-extrabold text-[#C41E3A] block mb-1 font-sans">🚌 버스 이용 시</span>
                      <p><strong>&ldquo;역삼역.포스코타워역삼&rdquo;</strong> 정류장 도보 4분 거리. 강남구 일대 광역버스, 지선/간선 버스 대부분 정차합니다.</p>
                    </div>

                    <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 flex gap-2 items-start mt-2">
                      <Info size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <p className="text-[11px] text-[#666666]">
                        <strong>주차 안내:</strong> 매장 건물 뒤편 주차 타워에 선착순 상시 무료 주차가 일부 가능합니다. 만차 시 근처 유료 유성 주차장을 이용해 주셔야 하므로 대중교통 이용을 강력 추천드립니다.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Notice text box */}
              <div className="bg-[#FDFBF7] rounded-xl border border-[#E5E1D8]/55 p-4 text-xs leading-relaxed text-[#666666] mt-4">
                📣 <strong>직장단 점심 단체팁:</strong> 단체 예약(6인~20인)은 당일 오전 10시 이전에 예약폼을 접수해 주셔야 하며, 피크타임(12시 전후)에는 현장 소통 문제로 전화를 통한 더블체크를 꼭 부탁드립니다.
              </div>

            </div>
          </div>

          {/* Right Side: Virtual Naver/Kakao Custom Vector Map UI (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between" id="location-map-right">
            <div className="bg-[#1F2937] rounded-3xl overflow-hidden relative border border-[#2C3E50] shadow-lg flex flex-col h-full min-h-[420px]">
              
              {/* Virtual Map Decorative Screen */}
              <div className="absolute inset-0 z-0 bg-[#FFFDF9]" id="map-visual-background">
                {/* Simulated Grid Lines representation of Seoul streets */}
                <svg className="w-full h-full text-gray-200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                  </defs>
                  
                  {/* Grid Lines */}
                  <rect width="100%" height="100%" fill="url(#grid)" />

                  {/* Subway Line 2 (Green major road representation) */}
                  <path d="M 0 100 L 800 100" stroke="#2ECC71" strokeWidth="24" className="opacity-80" />
                  
                  {/* Secondary Alley Streets */}
                  <path d="M 220 100 L 220 500" stroke="#ffffff" strokeWidth="48" />
                  <path d="M 220 100 L 220 500" stroke="#E2E8F0" strokeWidth="42" />
                  
                  <path d="M 220 280 L 800 280" stroke="#ffffff" strokeWidth="36" />
                  <path d="M 220 280 L 800 280" stroke="#E2E8F0" strokeWidth="30" />

                  {/* Teheran-ro Green Spine Outline Text */}
                  <text x="50" y="105" fill="#1E5E3A" fontSize="11" fontWeight="extrabold" className="font-sans tracking-wider">테헤란로 (Teheran-ro)</text>

                  {/* Subway Station circle */}
                  <circle cx="220" cy="100" r="18" fill="white" stroke="#2ECC71" strokeWidth="4" />
                  <circle cx="220" cy="100" r="12" fill="#2ECC71" />
                  <rect x="230" y="70" width="105" height="24" rx="4" fill="#1A5235" />
                  <text x="238" y="86" fill="white" fontSize="10" fontWeight="bold" className="font-sans">역삼역 (Yeoksam Stn)</text>
                  
                  {/* Line 2 Subway exit tag */}
                  <rect x="180" y="140" width="75" height="18" rx="3" fill="#1E4620" />
                  <text x="186" y="153" fill="#FFE500" fontSize="10" fontWeight="extrabold" className="font-sans">🚇 3번 출구</text>

                  {/* Tuixu-co Coffee block */}
                  <rect x="270" y="140" width="100" height="35" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
                  <text x="278" y="155" fill="#64748B" fontSize="9" fontWeight="bold">투썸플레이스</text>
                  <text x="278" y="167" fill="#94A3B8" fontSize="8">(도보 진입로)</text>

                  {/* GS25 Convenience block */}
                  <rect x="140" y="240" width="70" height="35" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
                  <text x="148" y="255" fill="#3B82F6" fontSize="9" fontWeight="black">GS25</text>
                  <text x="148" y="267" fill="#94A3B8" fontSize="8">(삼거리 우측)</text>

                  {/* Walk pathway line arrow indicator */}
                  <path d="M 220 135 L 220 280 L 380 280" fill="none" stroke="#C41E3A" strokeWidth="4" strokeDasharray="6 4" />
                  <polygon points="380,276 388,280 380,284" fill="#C41E3A" />
                  <text x="232" y="210" fill="#C41E3A" fontSize="10" fontWeight="black" className="font-sans">도보 3분</text>

                  {/* Restaurant target PIN */}
                  <g transform="translate(390, 245)">
                    {/* Pulsing glow ring */}
                    <circle cx="15" cy="15" r="28" fill="#C41E3A" className="animate-ping" opacity="0.15" />
                    <circle cx="15" cy="15" r="18" fill="#C41E3A" opacity="0.25" />
                    
                    {/* Main PIN marker */}
                    <path d="M15 0 C6.7 0 0 6.7 0 15 C0 24.3 15 40 15 40 C15 40 30 24.3 30 15 C30 6.7 23.3 0 15 0 Z" fill="#C41E3A" />
                    <circle cx="15" cy="13" r="6" fill="#FFFDF9" />
                  </g>
                  
                  <rect x="330" y="300" width="150" height="28" rx="6" fill="#C41E3A" shadow="md" />
                  <text x="340" y="318" fill="white" fontSize="9" fontWeight="extrabold" className="font-sans">현풍닭칼국수 강남역삼점</text>
                </svg>

                {/* Compass visual indicator */}
                <div className="absolute top-4 right-4 bg-white/85 backdrop-blur-md p-2 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 shadow-sm">
                  <Compass size={18} className="animate-spin-slow rotate-45 text-[#C41E3A]" />
                </div>

                {/* Legend helper indicator in bottom */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md border border-gray-200 px-3 py-2 rounded-xl text-[10px] text-[#4A4947] font-semibold flex items-center gap-1.5 shadow-sm">
                  <BadgeCheck size={12} className="text-[#C41E3A]" />
                  실서비스 도보 3분 정비 완료
                </div>
              </div>

              {/* Top gradient transparent barrier */}
              <div className="relative z-10 w-full bg-gradient-to-b from-black/25 to-transparent p-5 text-white flex justify-between items-start" id="map-visual-header">
                <div>
                  <h4 className="text-sm font-extrabold flex items-center gap-1">
                     실지도 노선 안내 (Yeoksam Local Map)
                  </h4>
                  <p className="text-[10px] text-gray-200 mt-0.5 font-medium">서울 시내 길에서 바로 확인 가능한 상세 약도 표기</p>
                </div>
              </div>

              {/* Bottom immediate action drawer triggers: Naver or Kakao mapping */}
              <div className="mt-auto relative z-10 bg-white border-t border-[#E5E1D8] p-4 sm:p-5 flex flex-col sm:flex-row gap-3 shadow-2xl" id="map-actions-dock">
                <a
                  id="direct-naver-map"
                  href={naverMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#1EC800] hover:bg-[#19A500] text-white font-extrabold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md text-center cursor-pointer"
                >
                  <Navigation size={13} strokeWidth={2} />
                  <span>네이버 지도로 길찾기</span>
                  <ExternalLink size={10} />
                </a>

                <a
                  id="direct-kakao-map"
                  href={kakaoMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#FEE500] hover:bg-[#F0D600] text-[#191919] font-extrabold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md text-center cursor-pointer"
                >
                  <Navigation size={13} strokeWidth={2} />
                  <span>카카오맵으로 길찾기</span>
                  <ExternalLink size={10} />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
