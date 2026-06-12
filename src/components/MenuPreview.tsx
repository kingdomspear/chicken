import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Sparkles, X } from 'lucide-react';
import { EXTRA_MENU_ITEMS, MENU_ITEMS } from '../data';

export default function MenuPreview() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  return (
    <section id="menu-preview" className="relative bg-white py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[var(--color-accent)]/6 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 left-0 h-80 w-80 rounded-full bg-[#e0c29d]/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col justify-between md:flex-row md:items-end" id="menu-header-flex">
          <div className="max-w-xl" id="menu-header-text">
            <div className="mb-4 inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)]/7 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
              <Sparkles size={11} className="text-[var(--color-accent)]" />
              Signature menu
            </div>
            <h3 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
              메뉴를 볼 때도
              <span className="block text-[var(--color-accent)]">방문 판단에 필요한 정보만 남겼습니다</span>
            </h3>
            <p className="mt-3 text-sm text-[var(--color-muted)] md:text-base">
              메뉴 설명은 과장보다 선택 기준에 집중했습니다. 어떤 메뉴가 누구에게 맞는지,
              어떤 상황에서 잘 어울리는지 바로 읽을 수 있도록 구성했습니다.
            </p>
          </div>

          <button
            id="view-all-menu-btn"
            onClick={() => setIsModalOpen(true)}
            className="mt-6 flex items-center gap-2 self-start rounded-full border border-[var(--color-accent)]/25 px-5 py-2.5 text-sm font-extrabold text-[var(--color-accent)] transition-all hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 md:mt-0 md:self-auto"
          >
            전체 메뉴 보기
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent)] text-[10px] text-white">
              {MENU_ITEMS.length + EXTRA_MENU_ITEMS.length}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4" id="menu-items-grid">
          {MENU_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              id={`menu-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-paper)] shadow-[0_18px_55px_-45px_rgba(36,29,27,0.6)]"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-gray-100">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-5">
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between">
                      {item.isSignature && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[10px] font-bold text-white">
                          <Check size={10} strokeWidth={3} />
                          대표 메뉴
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium tracking-wide text-white/90">{item.bestFor}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-grow flex-col p-6">
                <div className="mb-2.5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--color-paper-strong)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mb-1 flex items-baseline justify-between">
                  <h4 className="text-lg font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                    {item.name}
                  </h4>
                  <span className="ml-2 whitespace-nowrap font-mono text-lg font-extrabold tracking-tight text-[var(--color-accent)]">
                    {item.price}
                  </span>
                </div>
                <span className="mb-3.5 block text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {item.englishName}
                </span>

                <p className="flex-grow text-sm leading-7 text-[var(--color-muted)]">{item.description}</p>

                <div className="mt-5 space-y-3 border-t border-[var(--color-line)] pt-4 text-xs text-[var(--color-muted)]">
                  <p>
                    <strong className="text-[var(--color-ink)]">추천 상황:</strong> {item.bestFor}
                  </p>
                  <p>
                    <strong className="text-[var(--color-ink)]">한 줄 메모:</strong> {item.detail}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              id="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              id="modal-box"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-paper)] shadow-2xl"
            >
              <div className="relative flex items-center justify-between bg-[var(--color-accent)] p-6 text-white">
                <div>
                  <h3 className="text-xl font-bold">현풍닭칼국수 강남역삼점</h3>
                  <p className="mt-1 text-xs text-red-100">대표 메뉴와 운영 메모를 한 번에 확인하세요.</p>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={() => setIsModalOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  aria-label="전체 메뉴 닫기"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-grow space-y-8 overflow-y-auto p-6 md:p-8" id="modal-menu-scroll">
                <div>
                  <h4 className="mb-4 border-b border-[var(--color-accent)]/25 pb-1 text-sm font-extrabold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                    Main menu
                  </h4>
                  <div className="space-y-4">
                    {MENU_ITEMS.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-3">
                        <div className="flex-grow">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-bold text-[var(--color-ink)] md:text-base">{item.name}</span>
                            {item.isSignature && (
                              <span className="rounded bg-[var(--color-accent)]/10 px-1.5 py-0.5 text-[9px] font-bold text-[var(--color-accent)]">
                                대표
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-[var(--color-muted)]">{item.description}</p>
                          <p className="mt-1 text-[11px] text-[var(--color-muted)]">{item.detail}</p>
                        </div>
                        <span className="whitespace-nowrap font-mono text-sm font-bold text-[var(--color-accent)] md:text-base">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-4 border-b border-[var(--color-accent)]/25 pb-1 text-sm font-extrabold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                    Side menu
                  </h4>
                  <div className="space-y-4">
                    {EXTRA_MENU_ITEMS.map((item, idx) => (
                      <div key={idx} className="flex items-start justify-between gap-3">
                        <div className="flex-grow">
                          <span className="text-sm font-bold text-[var(--color-ink)] md:text-base">{item.name}</span>
                          <p className="mt-0.5 text-xs leading-snug text-[var(--color-muted)]">{item.description}</p>
                        </div>
                        <span className="whitespace-nowrap font-mono text-sm font-bold text-[var(--color-ink)] md:text-base">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-4 border-b border-[var(--color-line)] pb-1 text-sm font-extrabold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    Visit notes
                  </h4>
                  <div className="space-y-3 text-sm leading-7 text-[var(--color-muted)]">
                    <p>점심 피크타임에는 대기 가능성이 있어 방문 전 전화 문의가 가장 빠릅니다.</p>
                    <p>단체 방문, 포장, 주차 여부는 현장 상황에 따라 달라질 수 있으므로 자동 확정보다 전화 안내가 정확합니다.</p>
                    <p>이 페이지의 문의 도우미는 서버 저장이나 자동 발송 없이 문의 내용을 정리하는 역할로 사용하는 구성이 안전합니다.</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[var(--color-paper-strong)] p-4 text-xs leading-relaxed text-[var(--color-muted)]">
                  <strong className="text-[var(--color-ink)]">운영 메모:</strong> 실제 매장 운영에 없는 기능을 웹에서 확정된 것처럼 보이게 만들면 불필요한 전화 응대와 민원을 만들 수 있습니다. 메뉴 확인, 문의 준비, 길찾기, 운영 시간 안내처럼 바로 도움이 되는 정보만 남기는 편이 더 안정적입니다.
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-[var(--color-line)] bg-white p-4">
                <button
                  id="modal-cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl bg-gray-100 px-4 py-2.5 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:bg-gray-200"
                >
                  닫기
                </button>
                <button
                  id="modal-reserve-btn"
                  onClick={() => {
                    setIsModalOpen(false);
                    document.getElementById('booking-system')?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                  className="flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-deep)]"
                >
                  문의 도우미로 이동
                  <ArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
