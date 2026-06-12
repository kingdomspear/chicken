import { motion } from 'motion/react';
import { Clock3, CookingPot, Soup, Sparkles } from 'lucide-react';

export default function WhyUs() {
  const cards = [
    {
      id: 'why-1',
      icon: Soup,
      title: '대표 메뉴가 명확한 구성',
      description:
        '첫 방문 손님이 무엇을 먹어야 할지 바로 이해할 수 있도록 대표 메뉴 4개를 전면에 배치하고, 상세 설명은 장식보다 선택 기준 위주로 정리했습니다.',
      tag: '메뉴 이해도 강화',
    },
    {
      id: 'why-2',
      icon: Clock3,
      title: '운영 정보가 먼저 보이는 화면',
      description:
        '영업 시간, 브레이크 타임, 점심 피크타임, 단체 문의 기준을 한 페이지 안에서 빠르게 확인할 수 있게 구성해 실제 방문 준비에 초점을 맞췄습니다.',
      tag: '운영 신뢰성',
    },
    {
      id: 'why-3',
      icon: CookingPot,
      title: '허위 예약 연출 제거',
      description:
        '자동 확정, 실시간 좌석 확인, 문자 발송처럼 실제 시스템 없이 구현된 메시지를 없애고 문의를 돕는 도우미 흐름으로 전환했습니다.',
      tag: '운영 리스크 완화',
    },
  ];

  return (
    <section id="why-us" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center" id="why-us-header">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)]/7 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]"
          >
            <Sparkles size={11} className="text-[var(--color-accent)]" />
            Visit with confidence
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl"
          >
            디자인보다 먼저 챙긴 것은
            <span className="block text-[var(--color-accent)]">실제 운영에 맞는 구조</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base leading-relaxed text-[var(--color-muted)]"
          >
            첫 화면부터 메뉴 선택, 문의, 길찾기까지 흐름이 자연스럽게 이어지도록
            구조를 다듬었습니다. 방문자가 헷갈리는 요소와 운영에 부담을 주는 메시지는
            모두 줄였습니다.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3" id="why-us-grid">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              id={`why-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-paper)] p-8 shadow-[0_20px_60px_-40px_rgba(36,29,27,0.35)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--color-accent)] via-[#e0b98c] to-transparent" />

              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-paper-strong)] text-[var(--color-accent)]">
                  <card.icon size={22} />
                </div>
                <span className="rounded-full border border-[var(--color-accent)]/15 bg-[var(--color-accent)]/6 px-2.5 py-1 text-[11px] font-extrabold text-[var(--color-accent)]">
                  {card.tag}
                </span>
              </div>

              <h4 className="mb-4 text-xl font-bold tracking-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent)]">
                {card.title}
              </h4>

              <p className="flex-grow text-sm leading-7 text-[var(--color-muted)]">{card.description}</p>

              <div className="mt-6 border-t border-[var(--color-line)] pt-5 text-xs font-medium text-[var(--color-muted)]">
                방문자에게 필요한 정보가 먼저 나오도록 재구성
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
