import { motion } from 'motion/react';
import { BadgeAlert, ClipboardList, PhoneCall, Users } from 'lucide-react';
import { BRANCH_DATA, FAQS, OPERATIONS } from '../data';

const icons = [PhoneCall, Users, ClipboardList, BadgeAlert];

export default function CustomerReviews() {
  return (
    <section id="operations-guide" className="border-y border-[var(--color-line)]/60 bg-[var(--color-paper)] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)]/7 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Practical operation guide
          </div>
          <h3 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
            운영에 실제로 필요한 정보만
            <span className="block text-[var(--color-accent)]">눈에 띄게 재배치했습니다</span>
          </h3>
          <p className="mt-4 text-sm leading-7 text-[var(--color-muted)] md:text-base">
            방문자에게는 빠른 판단 기준을, 매장에는 과도한 오해와 문의를 줄일 수 있는
            구조를 목표로 했습니다. 예약, 단체, 포장, 주차 안내는 실제 응대 방식에 맞춰
            표현했습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          {OPERATIONS.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex h-full flex-col rounded-[28px] border border-[var(--color-line)] bg-white p-7 shadow-[0_20px_50px_-45px_rgba(36,29,27,0.5)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-paper-strong)] text-[var(--color-accent)]">
                    <Icon size={20} />
                  </div>
                  <span className="rounded-full bg-[var(--color-accent)]/8 px-2.5 py-1 text-[10px] font-bold text-[var(--color-accent)]">
                    {item.note}
                  </span>
                </div>
                <h4 className="mt-5 text-lg font-bold text-[var(--color-ink)]">{item.title}</h4>
                <p className="mt-3 flex-grow text-sm leading-7 text-[var(--color-muted)]">{item.body}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-[var(--color-line)] bg-[#1f1a18] p-7 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ead8c1]">Store note</p>
            <h4 className="mt-3 text-2xl font-bold">웹 페이지가 해야 할 일과 하지 말아야 할 일</h4>
            <div className="mt-5 space-y-3 text-sm leading-7 text-white/75">
              <p>{BRANCH_DATA.reservationGuide}</p>
              <p>{BRANCH_DATA.groupGuide}</p>
              <p>{BRANCH_DATA.takeoutGuide}</p>
              <p>{BRANCH_DATA.parkingGuide}</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-[var(--color-line)] bg-[var(--color-paper-strong)] p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">FAQ</p>
            <div className="mt-4 space-y-4">
              {FAQS.map((item) => (
                <div key={item.question} className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
                  <h5 className="text-sm font-bold text-[var(--color-ink)]">{item.question}</h5>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
