import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Calendar,
  Check,
  Clipboard,
  Copy,
  Info,
  Phone,
  RefreshCw,
  User,
  Users,
} from 'lucide-react';
import { BRANCH_DATA } from '../data';
import { ReservationData } from '../types';

const lunchTimeSlots = ['11:30', '12:00', '12:30', '13:00', '13:30', '14:00'];
const dinnerTimeSlots = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'];

function getLocalDateString() {
  const today = new Date();
  const local = new Date(today.getTime() - today.getTimezoneOffset() * 60_000);
  return local.toISOString().split('T')[0];
}

function formatDraft(data: ReservationData) {
  return [
    '[현풍닭칼국수 강남역삼점 방문 문의]',
    `이름: ${data.name}`,
    `연락처: ${data.phone}`,
    `방문일시: ${data.date} ${data.timeSlot}`,
    `인원: ${data.guests}명`,
    `좌석 희망: ${data.seatType === 'bar' ? '1~2인 바 좌석 문의' : '일반 테이블 문의'}`,
    `요청사항: ${data.specialRequest?.trim() || '없음'}`,
    '',
    '웹 문의 도우미에서 정리한 내용입니다. 가능 여부 확인 부탁드립니다.',
  ].join('\n');
}

export default function ReservationForm() {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    date: getLocalDateString(),
    timeSlot: '11:30',
    guests: 2,
    specialRequest: '',
    seatType: 'table',
  });
  const [draftText, setDraftText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleGuestChange = (guests: number) => {
    setFormData((prev) => ({
      ...prev,
      guests,
      seatType: guests > 2 ? 'table' : prev.seatType,
    }));
  };

  const handleSeatTypeChange = (seatType: 'bar' | 'table') => {
    if (seatType === 'bar' && formData.guests > 2) {
      return;
    }
    setFormData((prev) => ({ ...prev, seatType }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('이름과 연락처를 입력하면 문의 내용을 정리할 수 있습니다.');
      return;
    }

    setDraftText(formatDraft(formData));
    setCopied(false);
    setError('');
  };

  const handleCopy = async () => {
    if (!draftText) {
      return;
    }

    await navigator.clipboard.writeText(draftText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      date: getLocalDateString(),
      timeSlot: '11:30',
      guests: 2,
      specialRequest: '',
      seatType: 'table',
    });
    setDraftText('');
    setCopied(false);
    setError('');
  };

  return (
    <section id="booking-system" className="relative bg-white py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-paper)]/45 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-1 rounded-full bg-[var(--color-accent)]/7 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            <Clipboard size={11} className="text-[var(--color-accent)]" />
            Inquiry helper
          </span>
          <h3 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
            자동 확정 대신
            <span className="block text-[var(--color-accent)]">문의 내용을 정리하는 방식으로 바꿨습니다</span>
          </h3>
          <p className="mt-3 text-sm text-[var(--color-muted)] md:text-base">
            이 도우미는 입력 내용을 브라우저 안에서만 정리합니다. 실제 예약 확정이나
            문자 발송 없이, 전화 문의 전에 필요한 내용을 빠르게 준비할 수 있도록 구성했습니다.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            onSubmit={handleSubmit}
            className="space-y-8 rounded-[32px] border border-[var(--color-line)] bg-[var(--color-paper)] p-6 shadow-[0_20px_60px_-45px_rgba(36,29,27,0.45)] sm:p-8"
          >
            <div className="space-y-3">
              <label className="text-sm font-extrabold text-[var(--color-ink)]">좌석 희망</label>
              <div className="grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleSeatTypeChange('table')}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    formData.seatType === 'table'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/6 text-[var(--color-accent)]'
                      : 'border-[var(--color-line)] bg-white text-[var(--color-muted)]'
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.18em]">Table</span>
                  <p className="mt-2 text-base font-bold">일반 테이블 문의</p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">1인부터 단체까지 기본 문의 방식</p>
                </button>
                <button
                  type="button"
                  onClick={() => handleSeatTypeChange('bar')}
                  disabled={formData.guests > 2}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    formData.seatType === 'bar'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/6 text-[var(--color-accent)]'
                      : 'border-[var(--color-line)] bg-white text-[var(--color-muted)]'
                  } ${formData.guests > 2 ? 'cursor-not-allowed opacity-50' : ''}`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.18em]">Bar</span>
                  <p className="mt-2 text-base font-bold">1~2인 바 좌석 문의</p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">소규모 방문 시 희망 좌석을 미리 정리</p>
                </button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="booking-date" className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-ink)]">
                  <Calendar size={14} className="text-[var(--color-accent)]" />
                  방문 날짜
                </label>
                <input
                  type="date"
                  id="booking-date"
                  name="date"
                  value={formData.date}
                  min={getLocalDateString()}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[var(--color-line)] bg-white p-3 text-sm text-[var(--color-ink)] outline-none ring-0 transition-colors focus:border-[var(--color-accent)]"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-ink)]">
                  <Users size={14} className="text-[var(--color-accent)]" />
                  방문 인원
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 6, 8].map((guests) => (
                    <button
                      key={guests}
                      type="button"
                      onClick={() => handleGuestChange(guests)}
                      className={`rounded-xl border py-2 text-xs font-bold transition-colors ${
                        formData.guests === guests
                          ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                          : 'border-[var(--color-line)] bg-white text-[var(--color-muted)]'
                      }`}
                    >
                      {guests}명
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-[var(--color-line)] bg-white p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Lunch</p>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {lunchTimeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, timeSlot: time }))}
                      className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                        formData.timeSlot === time
                          ? 'bg-[var(--color-accent)] text-white'
                          : 'border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-muted)]'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-ink)]">Dinner</p>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {dinnerTimeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, timeSlot: time }))}
                      className={`rounded-lg py-2 text-xs font-bold transition-colors ${
                        formData.timeSlot === time
                          ? 'bg-[var(--color-accent)] text-white'
                          : 'border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-muted)]'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="customer-name" className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-ink)]">
                  <User size={14} className="text-[var(--color-accent)]" />
                  이름
                </label>
                <input
                  id="customer-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="홍길동"
                  className="w-full rounded-xl border border-[var(--color-line)] bg-white p-3 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="customer-phone" className="flex items-center gap-2 text-sm font-extrabold text-[var(--color-ink)]">
                  <Phone size={14} className="text-[var(--color-accent)]" />
                  연락처
                </label>
                <input
                  id="customer-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="010-1234-5678"
                  className="w-full rounded-xl border border-[var(--color-line)] bg-white p-3 font-mono text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="special-requests" className="text-sm font-extrabold text-[var(--color-ink)]">
                요청사항
              </label>
              <textarea
                id="special-requests"
                name="specialRequest"
                value={formData.specialRequest}
                onChange={handleInputChange}
                placeholder="예: 아이와 방문, 바 좌석 희망, 포장 문의 등"
                className="h-28 w-full resize-none rounded-xl border border-[var(--color-line)] bg-white p-3 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
              />
            </div>

            <div className="space-y-4 border-t border-[var(--color-line)] pt-6">
              <div className="flex gap-2 rounded-2xl bg-amber-50 p-4 text-xs leading-6 text-[var(--color-muted)]">
                <Info size={16} className="mt-0.5 shrink-0 text-amber-500" />
                <p>
                  입력 내용은 서버에 저장되거나 자동 전송되지 않습니다. 아래 내용을 정리한 뒤
                  매장에 전화 문의하는 흐름을 기준으로 구성했습니다.
                </p>
              </div>

              {error ? <p className="text-sm font-semibold text-[var(--color-accent)]">{error}</p> : null}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-[var(--color-accent)] px-4 py-4 text-sm font-bold text-white transition-colors hover:bg-[var(--color-accent-deep)]"
                >
                  문의 내용 정리하기
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-[var(--color-line)] bg-white px-4 py-4 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-paper-strong)]"
                >
                  <RefreshCw size={15} />
                  다시 작성
                </button>
              </div>
            </div>
          </motion.form>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-6"
          >
            <div className="rounded-[32px] border border-[var(--color-line)] bg-[#1f1a18] p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ead8c1]">How it works</p>
              <ol className="mt-5 space-y-4 text-sm leading-7 text-white/75">
                <li>1. 방문 날짜와 인원, 좌석 희망을 정리합니다.</li>
                <li>2. 문의 내용을 복사합니다.</li>
                <li>3. 매장 전화로 가능한 시간과 좌석 여부를 확인합니다.</li>
              </ol>
            </div>

            <div className="rounded-[32px] border border-[var(--color-line)] bg-[var(--color-paper)] p-7 shadow-[0_20px_60px_-45px_rgba(36,29,27,0.45)]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)]">Prepared note</p>
                  <h4 className="mt-2 text-xl font-bold text-[var(--color-ink)]">전화 전에 복사할 내용</h4>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!draftText}
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    draftText
                      ? 'bg-[var(--color-accent)] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                  aria-label="문의 내용 복사"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>

              <div className="mt-5 min-h-72 rounded-2xl border border-[var(--color-line)] bg-white p-4">
                {draftText ? (
                  <pre className="whitespace-pre-wrap text-sm leading-7 text-[var(--color-muted)]">{draftText}</pre>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-center text-sm leading-7 text-[var(--color-muted)]">
                    <Clipboard size={20} className="mb-3 text-[var(--color-accent)]" />
                    입력을 마치면 이 영역에 전화 문의용 메모가 정리됩니다.
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={`tel:${BRANCH_DATA.phone}`}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--color-accent)] px-4 py-4 text-sm font-bold text-white transition-colors hover:bg-[var(--color-accent-deep)]"
                >
                  <Phone size={16} />
                  매장에 전화하기
                </a>
                <p className="text-xs leading-6 text-[var(--color-muted)]">
                  문의 도우미는 브라우저 안에서만 동작합니다. 자동 접수, 알림톡, 문자 발송 기능은 포함하지 않았습니다.
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
