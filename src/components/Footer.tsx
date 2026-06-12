import { CalendarRange, MapPin, Phone } from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="footer-section" className="bg-[#171311] py-16 text-[#b6aca3]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/6 pb-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 text-left"
            >
              <span className="rounded-sm bg-[var(--color-accent)] px-2 py-0.5 text-sm font-extrabold tracking-widest text-white">
                현풍
              </span>
              <span className="text-lg font-extrabold text-white">닭칼국수</span>
              <span className="rounded border border-[var(--color-accent)]/40 px-1 py-0.5 text-[9px] font-semibold tracking-wide text-[var(--color-accent)]">
                강남역삼점
              </span>
            </button>
            <p className="max-w-sm text-xs leading-6 text-[#9f948b]">
              메뉴 확인, 운영 시간 확인, 문의 내용 정리, 지도 열기까지 한 흐름으로 연결한
              매장 안내 페이지입니다. 허위 예약 확정보다 실제 응대에 맞춘 안내를 우선했습니다.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:${BRANCH_DATA.phone}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                <Phone size={13} />
                전화 문의
              </a>
              <button onClick={() => scrollTo('booking-system')} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                <CalendarRange size={13} />
                문의 도우미
              </button>
              <button onClick={() => scrollTo('location-info')} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]">
                <MapPin size={13} />
                위치안내
              </button>
            </div>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Quick sections</h4>
            <div className="space-y-2 text-sm">
              <button onClick={() => scrollTo('why-us')} className="block text-left transition-colors hover:text-white">
                브랜드 포인트
              </button>
              <button onClick={() => scrollTo('menu-preview')} className="block text-left transition-colors hover:text-white">
                메뉴 보기
              </button>
              <button onClick={() => scrollTo('operations-guide')} className="block text-left transition-colors hover:text-white">
                운영 안내
              </button>
              <button onClick={() => scrollTo('booking-system')} className="block text-left font-semibold text-[var(--color-accent)]">
                예약 문의 도우미
              </button>
            </div>
          </div>

          <div className="space-y-4 md:col-span-5">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Store information</h4>
            <div className="space-y-2 text-sm leading-6">
              <p><strong className="text-white">주소:</strong> {BRANCH_DATA.address}</p>
              <p><strong className="text-white">전화:</strong> {BRANCH_DATA.phone}</p>
              <p><strong className="text-white">평일:</strong> {BRANCH_DATA.hours.weekdays}</p>
              <p><strong className="text-white">주말:</strong> {BRANCH_DATA.hours.weekends}</p>
              <p><strong className="text-white">안내:</strong> 입력 문의는 브라우저 안에서만 정리되며 자동 저장·자동 전송을 하지 않습니다.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-[11px] text-[#776e67] sm:flex-row sm:items-center">
          <p>© {currentYear} {BRANCH_DATA.name}. All rights reserved.</p>
          <p>Designed for practical operations, not fictional automation.</p>
        </div>
      </div>
    </footer>
  );
}
