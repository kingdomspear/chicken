import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Clock,
  Info,
  BadgeCheck,
} from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function LocationAndInfo() {
  const [activeTab, setActiveTab] = useState<'info' | 'transit'>('info');
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(BRANCH_DATA.name)}`;
  const kakaoMapUrl = `https://map.kakao.com/?q=${encodeURIComponent(BRANCH_DATA.name)}`;

  return (
    <section id="location-info" className="relative overflow-hidden border-t border-[var(--color-line)]/60 py-24">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#e5cbb2]/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)]/7 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            <MapPin size={11} className="text-[var(--color-accent)]" />
            Find our store
          </span>
          <h3 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
            위치 정보도
            <span className="block text-[var(--color-accent)]">바로 행동할 수 있게 정리했습니다</span>
          </h3>
          <p className="mt-3 text-sm text-[var(--color-muted)] md:text-base">
            주소, 영업 시간, 전화 문의, 지도 열기를 같은 구역에서 처리할 수 있도록
            동선을 정리했습니다.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12" id="location-grid">
          <div className="lg:col-span-5">
            <div className="rounded-[32px] border border-[var(--color-line)] bg-[var(--color-paper)] p-6 shadow-[0_20px_60px_-45px_rgba(36,29,27,0.45)] sm:p-8">
              <div className="flex border-b border-[var(--color-line)] pb-0.5">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`flex-1 border-b-2 pb-3 text-sm font-extrabold transition-colors ${
                    activeTab === 'info'
                      ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                      : 'border-transparent text-[var(--color-muted)]'
                  }`}
                >
                  기본 정보
                </button>
                <button
                  onClick={() => setActiveTab('transit')}
                  className={`flex-1 border-b-2 pb-3 text-sm font-extrabold transition-colors ${
                    activeTab === 'transit'
                      ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                      : 'border-transparent text-[var(--color-muted)]'
                  }`}
                >
                  방문 메모
                </button>
              </div>

              {activeTab === 'info' ? (
                <div className="mt-6 space-y-6">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/7 text-[var(--color-accent)]">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[var(--color-muted)]">주소</p>
                      <h4 className="mt-1 text-sm font-bold leading-6 text-[var(--color-ink)]">{BRANCH_DATA.address}</h4>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/7 text-[var(--color-accent)]">
                      <Clock size={16} />
                    </div>
                    <div className="space-y-1 text-sm text-[var(--color-muted)]">
                      <p><strong className="text-[var(--color-ink)]">평일</strong> {BRANCH_DATA.hours.weekdays}</p>
                      <p><strong className="text-[var(--color-ink)]">주말</strong> {BRANCH_DATA.hours.weekends}</p>
                      <p><strong className="text-[var(--color-ink)]">브레이크 타임</strong> {BRANCH_DATA.hours.breakTime}</p>
                      <p><strong className="text-[var(--color-ink)]">라스트 오더</strong> {BRANCH_DATA.hours.lastOrder}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/7 text-[var(--color-accent)]">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[var(--color-muted)]">전화 문의</p>
                      <a href={`tel:${BRANCH_DATA.phone}`} className="mt-1 block text-lg font-bold text-[var(--color-ink)] hover:text-[var(--color-accent)]">
                        {BRANCH_DATA.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-muted)]">
                  <p>{BRANCH_DATA.notice}</p>
                  <p>{BRANCH_DATA.groupGuide}</p>
                  <p>{BRANCH_DATA.takeoutGuide}</p>
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6">
                    <Info size={14} className="mb-2 text-amber-500" />
                    {BRANCH_DATA.parkingGuide}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative flex min-h-[460px] flex-col overflow-hidden rounded-[32px] border border-[var(--color-line)] bg-white shadow-[0_20px_60px_-45px_rgba(36,29,27,0.45)]"
            >
              <div className="absolute inset-0 bg-[#fffdf8]" id="map-visual-background">
                <svg className="h-full w-full text-gray-200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  <path d="M 0 100 L 900 100" stroke="#2ECC71" strokeWidth="24" className="opacity-80" />
                  <path d="M 220 100 L 220 540" stroke="#ffffff" strokeWidth="48" />
                  <path d="M 220 100 L 220 540" stroke="#E2E8F0" strokeWidth="42" />
                  <path d="M 220 290 L 900 290" stroke="#ffffff" strokeWidth="36" />
                  <path d="M 220 290 L 900 290" stroke="#E2E8F0" strokeWidth="30" />
                  <text x="50" y="104" fill="#1E5E3A" fontSize="11" fontWeight="extrabold">테헤란로</text>
                  <circle cx="220" cy="100" r="18" fill="white" stroke="#2ECC71" strokeWidth="4" />
                  <circle cx="220" cy="100" r="12" fill="#2ECC71" />
                  <rect x="230" y="70" width="118" height="24" rx="4" fill="#1A5235" />
                  <text x="240" y="86" fill="white" fontSize="10" fontWeight="bold">역삼역 3번 출구</text>
                  <path d="M 220 132 L 220 290 L 382 290" fill="none" stroke="#b91c2f" strokeWidth="4" strokeDasharray="6 4" />
                  <polygon points="382,286 390,290 382,294" fill="#b91c2f" />
                  <text x="235" y="214" fill="#b91c2f" fontSize="10" fontWeight="black">도보 3분 내외</text>
                  <g transform="translate(392, 252)">
                    <circle cx="15" cy="15" r="28" fill="#b91c2f" className="animate-ping" opacity="0.15" />
                    <circle cx="15" cy="15" r="18" fill="#b91c2f" opacity="0.25" />
                    <path d="M15 0 C6.7 0 0 6.7 0 15 C0 24.3 15 40 15 40 C15 40 30 24.3 30 15 C30 6.7 23.3 0 15 0 Z" fill="#b91c2f" />
                    <circle cx="15" cy="13" r="6" fill="#FFFDF9" />
                  </g>
                  <rect x="334" y="310" width="164" height="28" rx="6" fill="#b91c2f" />
                  <text x="344" y="328" fill="white" fontSize="9" fontWeight="extrabold">현풍닭칼국수 강남역삼점</text>
                </svg>

                <div className="absolute right-4 top-4 flex items-center justify-center rounded-full border border-gray-200 bg-white/85 p-2 text-gray-500 shadow-sm">
                  <Compass size={18} className="animate-spin-slow rotate-45 text-[var(--color-accent)]" />
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white/95 px-3 py-2 text-[10px] font-semibold text-[#4A4947] shadow-sm">
                  <BadgeCheck size={12} className="text-[var(--color-accent)]" />
                  실사용 기준으로 단순화한 안내 약도
                </div>
              </div>

              <div className="relative z-10 bg-gradient-to-b from-black/25 to-transparent p-5 text-white">
                <h4 className="text-sm font-extrabold">약도와 지도 바로가기</h4>
                <p className="mt-1 text-[10px] text-gray-200">실제 길찾기는 네이버/카카오 지도로 바로 이동합니다.</p>
              </div>

              <div className="relative z-10 mt-auto flex flex-col gap-3 border-t border-[var(--color-line)] bg-white p-4 sm:flex-row">
                <a
                  href={naverMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#1EC800] px-4 py-3.5 text-center text-xs font-extrabold text-white transition-colors hover:bg-[#19a500]"
                >
                  <Navigation size={13} strokeWidth={2} />
                  네이버 지도
                  <ExternalLink size={10} />
                </a>
                <a
                  href={kakaoMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#FEE500] px-4 py-3.5 text-center text-xs font-extrabold text-[#191919] transition-colors hover:bg-[#f0d600]"
                >
                  <Navigation size={13} strokeWidth={2} />
                  카카오맵
                  <ExternalLink size={10} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
