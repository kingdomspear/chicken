import { motion } from 'motion/react';
import { ArrowDownRight, CalendarRange, MapPin, Phone } from 'lucide-react';
import { BRANCH_DATA, HERO_IMAGE } from '../data';

export default function Hero() {
  const handleScrollToBooking = () => {
    const bookingElement = document.getElementById('booking-system');
    if (!bookingElement) {
      return;
    }

    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = bookingElement.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;

    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth',
    });
  };

  return (
    <section id="hero-section" className="relative flex min-h-screen items-center overflow-hidden bg-[#1f1a18] pt-16">
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="현풍닭칼국수 대표 닭칼국수"
          className="h-full w-full scale-105 object-cover object-center opacity-40"
          id="hero-bg-img"
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#171311] via-[#171311]/82 to-[#171311]/38" />
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_top_right,rgba(185,28,47,0.24),transparent_28%)]" />
      </div>

      <div className="relative z-20 mx-auto flex max-w-7xl flex-col gap-10 px-4 py-24 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[var(--color-accent)]/92 px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-white shadow-lg shadow-[var(--color-accent)]/20"
            id="hero-badge"
          >
            운영 안내
            <span className="text-white/70">·</span>
            점심 피크타임 11:30~13:00
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-8 text-sm font-semibold tracking-[0.28em] text-[#ead8c1]"
          >
            GANGNAM YEOKSAM KALGUKSU HOUSE
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl"
          >
            현풍닭칼국수
            <span className="mt-2 block text-[var(--color-accent)]">강남역삼점</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-6 max-w-2xl text-base leading-8 text-[#f0e8df] sm:text-lg"
            id="hero-subheadline"
          >
            화려한 예약 연출보다 실제 방문에 필요한 정보를 먼저 정리했습니다. 메뉴,
            운영 시간, 피크타임 안내, 문의 동선을 한 화면에서 확인할 수 있는
            강남역삼점 방문 안내 페이지입니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            id="hero-actions"
          >
            <button
              id="hero-reserve-btn"
              onClick={handleScrollToBooking}
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[var(--color-accent)] px-8 py-4 text-base font-bold text-white shadow-xl shadow-[var(--color-accent)]/20 transition-colors hover:bg-[var(--color-accent-deep)]"
            >
              <CalendarRange size={18} />
              문의 내용 정리하기
            </button>
            <a
              id="hero-phone-btn"
              href={`tel:${BRANCH_DATA.phone}`}
              className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/12"
            >
              <Phone size={18} className="text-[#ead8c1]" />
              {BRANCH_DATA.phone}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="grid gap-4 rounded-[28px] border border-white/10 bg-black/24 p-5 text-white shadow-2xl backdrop-blur-md sm:grid-cols-3 lg:w-[32rem] lg:grid-cols-1"
        >
          <div className="rounded-2xl border border-white/10 bg-white/6 p-5">
            <div className="flex items-center justify-between text-sm font-semibold text-[#f5e7d3]">
              오늘 방문 포인트
              <ArrowDownRight size={16} className="text-[var(--color-accent)]" />
            </div>
            <p className="mt-3 text-xl font-bold text-white">메뉴 확인 후 전화 문의</p>
            <p className="mt-2 text-sm leading-6 text-white/70">
              자동 확정처럼 보이는 흐름 대신, 실제 응대에 맞는 문의 동선을 먼저 안내합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#f5e7d3]">
              <MapPin size={16} className="text-[var(--color-accent)]" />
              역삼역 3번 출구 도보권
            </div>
            <p className="mt-3 text-base font-semibold text-white">{BRANCH_DATA.roadAddress}</p>
            <p className="mt-2 text-sm leading-6 text-white/70">{BRANCH_DATA.transitGuide}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-5">
            <div className="text-sm font-semibold text-[#f5e7d3]">운영 시간</div>
            <div className="mt-3 space-y-2 text-sm text-white/85">
              <p>평일 {BRANCH_DATA.hours.weekdays}</p>
              <p>주말 {BRANCH_DATA.hours.weekends}</p>
              <p className="text-[#f5e7d3]">{BRANCH_DATA.hours.breakTime}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 h-20 bg-gradient-to-t from-[var(--color-cream)] to-transparent" />
    </section>
  );
}
