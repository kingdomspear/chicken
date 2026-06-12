import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, MessageSquare, CheckCircle, Info, Phone, User, RefreshCw, AlertCircle, Copy, Check } from 'lucide-react';
import { BRANCH_DATA } from '../data';
import { ReservationData } from '../types';

export default function ReservationForm() {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '11:30',
    guests: 2,
    specialRequest: '',
    seatType: 'table'
  });

  const [isCopied, setIsCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmData, setConfirmData] = useState<ReservationData | null>(null);

  // Logical time ranges requested
  const lunchTimeSlots = ['11:30', '12:00', '12:30', '13:00', '13:30', '14:05'];
  const dinnerTimeSlots = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      
      // Smart enforcement: if guest count > 2, automatically set seat type to table
      if (name === 'guests') {
        const guestNum = parseInt(value, 10);
        if (guestNum > 2) {
          updated.seatType = 'table';
        }
      }
      return updated;
    });
  };

  const handleSeatTypeChange = (type: 'bar' | 'table') => {
    if (type === 'bar' && formData.guests > 2) {
      // Don't allow bar seat for > 2 guests
      return;
    }
    setFormData((prev) => ({ ...prev, seatType: type }));
  };

  const handleGuestChange = (num: number) => {
    setFormData((prev) => {
      const updated = { ...prev, guests: num };
      if (num > 2) {
        updated.seatType = 'table';
      }
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('이름과 전화번호를 정확히 입력해주세요.');
      return;
    }

    setIsSubmitting(true);

    // Simulate Server Request Lag for realistic premium interactions
    setTimeout(() => {
      setIsSubmitting(false);
      setConfirmData({ ...formData });
      setBookingConfirmed(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      date: new Date().toISOString().split('T')[0],
      timeSlot: '11:30',
      guests: 2,
      specialRequest: '',
      seatType: 'table'
    });
    setBookingConfirmed(false);
    setConfirmData(null);
  };

  const copyBookingCode = () => {
    const code = `HYEONPUNG-${Math.floor(100000 + Math.random() * 900000)}`;
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="booking-system" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FDFBF7]/60 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16" id="booking-header">
          <span className="inline-flex items-center gap-1 bg-[#C41E3A]/5 text-[#C41E3A] px-3 py-1 rounded-full text-xs font-bold tracking-widest font-sans uppercase mb-4">
            <Calendar size={11} className="text-[#C41E3A]" />
            Easy Reservation
          </span>
          <h3 className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight font-serif">
            기다림 없는 <span className="text-[#C41E3A]">간편 예약 시스템</span>
          </h3>
          <p className="mt-3 text-[#666666] text-sm md:text-base">
            대기 줄이 긴 피크타임(11:30~13:00)에도 예약 시 우선 입장 혜택을 드립니다. 번거로운 가입 없이 30초 만에 접수하세요.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#FDFBF7] rounded-3xl border border-[#E5E1D8]/80 shadow-xl overflow-hidden" id="booking-card">
          <AnimatePresence mode="wait">
            {!bookingConfirmed ? (
              /* ACTIVE FORM SCREEN */
              <motion.form
                id="active-booking-form"
                key="booking-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="p-6 sm:p-10 md:p-12 space-y-8"
              >
                {/* Seat Type Selector (Traditional Korean custom bar or standard table) */}
                <div className="space-y-3">
                  <label className="text-sm font-extrabold text-[#333333] flex items-center gap-1.5">
                    좌석 구분 선택 <span className="text-xs text-[#8B8884] font-medium">(1~2인 혼밥 바 완비)</span>
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      id="select-table-seat"
                      onClick={() => handleSeatTypeChange('table')}
                      className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-24 ${
                        formData.seatType === 'table'
                          ? 'border-[#C41E3A] bg-[#C41E3A]/5 text-[#C41E3A] shadow-md shadow-[#C41E3A]/5'
                          : 'border-[#E5E1D8] bg-white text-[#555555] hover:border-[#8B8884]/55'
                      }`}
                    >
                      <span className="text-xs font-sans font-bold uppercase tracking-wider">주변 테이블 석</span>
                      <span className="text-base font-extrabold font-serif">일반 테이블 좌석 <span className="text-xs font-semibold block text-[#666666]/80 mt-1">1인 ~ 8인까지 단체 가능</span></span>
                    </button>
                    
                    <button
                      type="button"
                      id="select-bar-seat"
                      onClick={() => handleSeatTypeChange('bar')}
                      disabled={formData.guests > 2}
                      className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-24 relative ${
                        formData.guests > 2 ? 'opacity-40 cursor-not-allowed bg-gray-100 border-[#E5E1D8]' : ''
                      } ${
                        formData.seatType === 'bar'
                          ? 'border-[#C41E3A] bg-[#C41E3A]/5 text-[#C41E3A] shadow-md shadow-[#C41E3A]/5'
                          : 'border-[#E5E1D8] bg-white text-[#555555] hover:border-[#8B8884]/55'
                      }`}
                    >
                      <span className="text-xs font-sans font-bold uppercase tracking-wider">혼밥 바(Bar) 안늑석</span>
                      <span className="text-base font-extrabold font-serif">개인 1인/2인 바 전용 <span className="text-xs font-semibold block text-[#666666]/80 mt-1">충전 포트 및 스마트폰 스탠드 완비</span></span>
                      {formData.guests > 2 && (
                        <span className="absolute top-2 right-2 flex items-center gap-1 text-[9px] bg-amber-500/10 text-amber-600 px-1.5 py-0.5 rounded font-bold">
                          <AlertCircle size={9} /> 1-2인 한정
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Date & Guest Count Selection in Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date Selector */}
                  <div className="space-y-2">
                    <label htmlFor="booking-date" className="text-sm font-extrabold text-[#333333] flex items-center gap-2">
                      <Calendar size={14} className="text-[#C41E3A]" />
                      방문 날짜 선택
                    </label>
                    <input
                      type="date"
                      id="booking-date"
                      name="date"
                      value={formData.date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-[#E5E1D8] p-3 rounded-lg text-sm text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#C41E3A]/20 focus:border-[#C41E3A] font-medium"
                      required
                    />
                  </div>

                  {/* Guest Selector Counter */}
                  <div className="space-y-2">
                    <label className="text-sm font-extrabold text-[#333333] flex items-center gap-2">
                      <Users size={14} className="text-[#C41E3A]" />
                      방문 인원
                    </label>
                    <div className="flex items-center gap-1.5" id="guests-pills-row">
                      {[1, 2, 3, 4, 6, 8].map((num) => (
                        <button
                          key={num}
                          type="button"
                          id={`guest-pill-${num}`}
                          onClick={() => handleGuestChange(num)}
                          className={`flex-grow py-2.5 px-3 border rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer ${
                            formData.guests === num
                              ? 'bg-[#C41E3A] text-white border-[#C41E3A]'
                              : 'bg-white text-[#555555] border-[#E5E1D8] hover:bg-gray-100'
                          }`}
                        >
                          {num}명
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Time Slot Picker grouped by Lunch & Dinner */}
                <div className="space-y-3">
                  <label className="text-sm font-extrabold text-[#333333] flex items-center gap-2">
                    <Clock size={14} className="text-[#C41E3A]" />
                    시간대 선택 
                  </label>

                  <div className="space-y-4 bg-white p-5 rounded-xl border border-[#E5E1D8]">
                    {/* Lunch Range */}
                    <div>
                      <span className="text-[11px] font-sans font-bold text-[#C41E3A] tracking-wider uppercase block mb-2.5">
                        ☀️ 점심 피크 타임 (LUNCH 11:30 - 14:00)
                      </span>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {lunchTimeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            id={`time-p-lunch-${time}`}
                            onClick={() => setFormData((prev) => ({ ...prev, timeSlot: time }))}
                            className={`py-2 rounded text-xs font-bold font-mono transition-colors cursor-pointer ${
                              formData.timeSlot === time
                                ? 'bg-[#C41E3A] text-white'
                                : 'bg-[#FDFBF7] text-[#555555] border border-[#E5E1D8]/50 hover:bg-gray-100'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Dinner Range */}
                    <div>
                      <span className="text-[11px] font-sans font-bold text-[#EAD8C1] tracking-wider uppercase block mb-2.5">
                        🌙 저녁 타임 (DINNER 17:00 - 21:00)
                      </span>
                      <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
                        {dinnerTimeSlots.map((time) => (
                          <button
                            key={time}
                            type="button"
                            id={`time-p-dinner-${time}`}
                            onClick={() => setFormData((prev) => ({ ...prev, timeSlot: time }))}
                            className={`py-2 rounded text-xs font-bold font-mono transition-colors cursor-pointer ${
                              formData.timeSlot === time
                                ? 'bg-[#C41E3A] text-white'
                                : 'bg-[#FDFBF7] text-[#555555] border border-[#E5E1D8]/50 hover:bg-gray-100'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="customer-name" className="text-sm font-extrabold text-[#333333] flex items-center gap-2">
                      <User size={14} className="text-[#C41E3A]" />
                      예약자 이름
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        id="customer-name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="홍길동"
                        className="w-full bg-white border border-[#E5E1D8] p-3 rounded-lg text-sm text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#C41E3A]/20 focus:border-[#C41E3A] font-medium"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2">
                    <label htmlFor="customer-phone" className="text-sm font-extrabold text-[#333333] flex items-center gap-2">
                      <Phone size={14} className="text-[#C41E3A]" />
                      휴대폰 번호 (예약 문자 수신용)
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        id="customer-phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="010-1234-5678"
                        className="w-full bg-white border border-[#E5E1D8] p-3 rounded-lg text-sm text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#C41E3A]/20 focus:border-[#C41E3A] font-medium font-mono"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Special Request */}
                <div className="space-y-2">
                  <label htmlFor="special-requests" className="text-sm font-extrabold text-[#333333] flex items-center gap-2">
                    <MessageSquare size={14} className="text-[#C41E3A]" />
                    요청사항 <span className="text-xs text-[#8B8884] font-medium">(선택사항)</span>
                  </label>
                  <textarea
                    name="specialRequest"
                    id="special-requests"
                    value={formData.specialRequest}
                    onChange={handleInputChange}
                    placeholder="예: 혼밥 바 좌석 원함, 아기 의자 필요, 국물 많이 등"
                    className="w-full bg-white border border-[#E5E1D8] p-3 rounded-lg text-sm text-[#555555] focus:outline-none focus:ring-2 focus:ring-[#C41E3A]/20 focus:border-[#C41E3A] font-medium h-24 resize-none"
                  />
                </div>

                {/* Notice & Submit Action */}
                <div className="pt-6 border-t border-[#E5E1D8]/50 space-y-4">
                  <div className="flex items-start gap-2.5 p-4 bg-amber-50 rounded-xl text-xs text-[#666666]/95 leading-relaxed">
                    <Info size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>예약 안내:</strong> 점심 시간(11:30~13:00)에는 예약 시간에 맞춰 우선 배정되나, 역삼동 현장 회전 상황에 따라 2~5분의 짧은 무알 대기가 발생할 수 있습니다. <strong>예약 확정 후 입력하신 번호로 카카오 알림톡 또는 문자가 실시간 자동 발송됩니다.</strong>
                    </div>
                  </div>

                  <p className="text-xs text-[#8B8884] text-center font-bold">
                    🔔 예약 확정 후 문자로 실시간 매장 접수 안내가 자동 발송됩니다.
                  </p>

                  <button
                    type="submit"
                    id="submit-booking-btn"
                    disabled={isSubmitting}
                    className="w-full bg-[#C41E3A] hover:bg-[#A3182E] text-white font-bold py-4 rounded-xl text-base tracking-wide shadow-lg shadow-[#C41E3A]/15 cursor-pointer flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="animate-spin" size={18} />
                        실시간 좌석 확인 중...
                      </>
                    ) : (
                      '간편 예약 완료하기 (우선입장)'
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              /* CONFIRMED RECEIPT/TICKET SCREEN */
              <motion.div
                id="booking-confirmed-screen"
                key="booking-confirmed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-10 md:p-12 text-center"
              >
                <div className="flex flex-col items-center max-w-md mx-auto">
                  <div className="w-16 h-16 rounded-full bg-[#C41E3A]/10 flex items-center justify-center mb-6">
                    <CheckCircle size={36} className="text-[#C41E3A]" />
                  </div>

                  <h4 className="text-xl sm:text-2xl font-black text-[#333333] font-serif">방문 예약이 접수되었습니다!</h4>
                  <p className="text-xs text-[#8B8884] mt-2 font-semibold">예약 확정 즉시 {confirmData?.phone} 번호로 확정 문자가 전송됩니다.</p>

                  {/* Visual Smartphone Ticket */}
                  <div className="w-full bg-white rounded-2xl border border-[#E5E1D8]/80 shadow-inner p-6 sm:p-8 space-y-5 my-8 relative overflow-hidden text-left">
                    {/* Top ticket strip cut decoration */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#C41E3A]" />
                    
                    <div className="flex justify-between items-center pb-4 border-b border-[#F2EDE2]">
                      <div>
                        <span className="text-[10px] text-[#8B8884] font-medium">BRANCH OFFICE</span>
                        <h5 className="text-sm font-bold text-[#333333] font-serif">{BRANCH_DATA.name}</h5>
                      </div>
                      <span className="text-[10px] bg-[#C41E3A]/5 text-[#C41E3A] font-extrabold px-2 py-0.5 rounded tracking-wide font-sans">
                        우선 배정 확정
                      </span>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#8B8884] font-semibold">예약자명</span>
                        <span className="text-[#333333] font-bold">{confirmData?.name} 고객님</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#8B8884] font-semibold">예약인원</span>
                        <span className="text-[#333333] font-bold">{confirmData?.guests}명 ({confirmData?.seatType === 'bar' ? '혼밥 전용 바 좌석' : '일반 테이블석'})</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[#8B8884] font-semibold">방문일시</span>
                        <span className="text-[#C41E3A] font-extrabold">{confirmData?.date} / {confirmData?.timeSlot}</span>
                      </div>
                      {confirmData?.specialRequest && (
                        <div className="flex flex-col gap-1 pt-2 border-t border-dashed border-[#F2EDE2] text-xs">
                          <span className="text-[#8B8884] font-semibold">고객 요청사항</span>
                          <span className="text-[#555555] bg-[#FDFBF7] p-2 rounded border border-[#E5E1D8]/50">{confirmData?.specialRequest}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#F2EDE2] flex items-center justify-between text-[11px] text-[#8B8884] font-mono">
                      <span>RESERVATION ID CODE:</span>
                      <button
                        type="button"
                        id="copy-code-btn"
                        onClick={copyBookingCode}
                        className="flex items-center gap-1 font-bold text-[#C41E3A] hover:text-[#A3182E] cursor-pointer"
                      >
                        {isCopied ? <Check size={12} className="text-[#C41E3A]" /> : <Copy size={12} />}
                        {isCopied ? '복사완료' : 'HY-695421'}
                      </button>
                    </div>
                  </div>

                  <div className="w-full flex flex-col sm:flex-row gap-4">
                    <button
                      type="button"
                      id="reset-booking-btn"
                      onClick={handleReset}
                      className="flex-grow flex items-center justify-center gap-1.5 bg-[#F2EDE2] border border-[#E2DDD0] text-[#333333] font-semibold text-xs py-3 rounded-lg hover:bg-[#F2EDE2]/80 transition-colors cursor-pointer"
                    >
                      <RefreshCw size={13} />
                      다른 시간대로 변경 / 추가 예약
                    </button>
                    <a
                      id="exit-to-phone-call"
                      href={`tel:${BRANCH_DATA.phone}`}
                      className="flex-grow flex items-center justify-center gap-1.5 bg-[#C41E3A] hover:bg-[#A3182E] text-white font-semibold text-xs py-3 rounded-lg transition-colors cursor-pointer"
                    >
                      <Phone size={13} />
                      매장에 직접 문의 전화걸기
                    </a>
                  </div>

                  <p className="text-[11px] text-[#A7A39E] mt-6 leading-relaxed">
                    ※ 부득이하게 예약 취소 또는 방문 인원 변경이 필요하신 경우 <br />
                    매장 전화번호 <a href={`tel:${BRANCH_DATA.phone}`} className="underline font-bold text-[#C41E3A]">{BRANCH_DATA.phone}</a>로 직통 문의해 주시기 바랍니다.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
