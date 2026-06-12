import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarRange, Menu, Phone, X } from 'lucide-react';
import { BRANCH_DATA } from '../data';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (!element) {
      return;
    }

    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;

    window.scrollTo({
      top: elementPosition - offset,
      behavior: 'smooth',
    });
  };

  return (
    <header
      id="main-header"
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--color-line)]/70 bg-[var(--color-paper)]/95 py-3 shadow-sm backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex cursor-pointer flex-col text-left"
          id="logo-container"
        >
          <div className="flex items-center gap-1.5">
            <span className="rounded-sm bg-[var(--color-accent)] px-2 py-0.5 text-lg font-bold tracking-widest text-white transition-transform group-hover:scale-105">
              현풍
            </span>
            <span className="text-xl font-black tracking-tight text-[var(--color-ink)] md:text-2xl">
              닭칼국수
            </span>
          </div>
          <span className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--color-accent)]">
            GANGNAM YEOKSAM · 강남역삼점
          </span>
        </button>

        <nav className="hidden items-center space-x-8 text-sm font-medium text-[var(--color-muted)] md:flex" id="desktop-nav">
          <button onClick={() => scrollToSection('why-us')} className="transition-colors hover:text-[var(--color-accent)]">
            브랜드 포인트
          </button>
          <button onClick={() => scrollToSection('menu-preview')} className="transition-colors hover:text-[var(--color-accent)]">
            메뉴
          </button>
          <button onClick={() => scrollToSection('operations-guide')} className="transition-colors hover:text-[var(--color-accent)]">
            운영 안내
          </button>
          <button onClick={() => scrollToSection('booking-system')} className="transition-colors hover:text-[var(--color-accent)]">
            예약 문의
          </button>
          <button onClick={() => scrollToSection('location-info')} className="transition-colors hover:text-[var(--color-accent)]">
            위치안내
          </button>
        </nav>

        <div className="hidden items-center gap-3 lg:flex" id="header-ctas">
          <a
            id="phone-cta"
            href={`tel:${BRANCH_DATA.phone}`}
            className="flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-white/85 px-3 py-1.5 text-xs text-[var(--color-muted)] transition-all hover:bg-[var(--color-paper-strong)] hover:text-[var(--color-accent)]"
          >
            <Phone size={13} className="text-[var(--color-accent)]" />
            <span className="font-mono font-semibold">{BRANCH_DATA.phone}</span>
          </a>
          <button
            id="header-reserve"
            onClick={() => scrollToSection('booking-system')}
            className="flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[var(--color-accent-deep)]"
          >
            <CalendarRange size={14} />
            문의 내용 정리
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden" id="mobile-menu-actions">
          <a
            id="mobile-phone-call"
            href={`tel:${BRANCH_DATA.phone}`}
            className="rounded-full bg-[var(--color-accent)]/8 p-2 text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)]/12"
          >
            <Phone size={18} />
          </a>
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-md p-2 text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
            aria-label="메뉴 열기"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="absolute left-0 right-0 top-full overflow-hidden border-b border-[var(--color-line)] bg-[var(--color-paper)]/98 shadow-lg md:hidden"
          >
            <div className="flex flex-col space-y-4 px-5 py-6">
              <button onClick={() => scrollToSection('why-us')} className="border-b border-[var(--color-line)]/40 py-2 text-left text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]">
                브랜드 포인트
              </button>
              <button onClick={() => scrollToSection('menu-preview')} className="border-b border-[var(--color-line)]/40 py-2 text-left text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]">
                메뉴
              </button>
              <button onClick={() => scrollToSection('operations-guide')} className="border-b border-[var(--color-line)]/40 py-2 text-left text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]">
                운영 안내
              </button>
              <button onClick={() => scrollToSection('booking-system')} className="border-b border-[var(--color-line)]/40 py-2 text-left text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]">
                예약 문의
              </button>
              <button onClick={() => scrollToSection('location-info')} className="border-b border-[var(--color-line)]/40 py-2 text-left text-base font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]">
                위치안내
              </button>

              <div className="flex flex-col gap-3 pt-4">
                <a
                  id="mob-call-cta"
                  href={`tel:${BRANCH_DATA.phone}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-strong)] px-4 py-3 text-sm font-semibold text-[var(--color-ink)]"
                >
                  <Phone size={16} className="text-[var(--color-accent)]" />
                  전화 문의하기
                </a>
                <button
                  id="mob-reserve-cta"
                  onClick={() => scrollToSection('booking-system')}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent-deep)]"
                >
                  <CalendarRange size={16} />
                  문의 내용 정리
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
