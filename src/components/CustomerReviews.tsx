import { motion } from 'motion/react';
import { Star, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../data';

export default function CustomerReviews() {
  return (
    <section id="customer-reviews" className="py-24 bg-[#FDFBF7] border-t border-b border-[#E5E1D8]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="reviews-header">
          <div className="inline-flex items-center gap-1 bg-[#C41E3A]/5 text-[#C41E3A] px-3 py-1 rounded-full text-xs font-bold tracking-widest font-sans uppercase mb-4">
            <MessageSquare size={11} className="text-[#C41E3A]" />
            MEMBER EXPERIENCES
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight font-serif">
            매장 방문 손님들이 직접 증명하는 <span className="text-[#C41E3A]">리얼 후기</span>
          </h3>
          <p className="mt-4 text-[#666666] text-sm md:text-base">
            까다로운 강남 테헤란로 직장인 고객들의 입맛을 단번에 잡았습니다. 속 깊은 정수와 매운 겉절이의 황홀한 궁합!
          </p>
        </div>

        {/* Reviews Cards List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="reviews-cards-grid">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={idx}
              id={`review-card-${idx}`}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-xl p-8 border border-[#E5E1D8]/80 shadow-sm flex flex-col justify-between h-full"
            >
              <div>
                {/* 5 Stars Rating Indicator */}
                <div className="flex gap-1 mb-5" id={`stars-indicator-${idx}`}>
                  {[...Array(rev.rating)].map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      size={14}
                      className="fill-amber-400 stroke-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Review Text Body */}
                <p className="text-[#555555] text-sm leading-relaxed mb-6 italic font-serif">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center justify-between pt-4 border-t border-[#F2EDE2]">
                <div>
                  <h4 className="text-sm font-bold text-[#333333] font-serif">{rev.name}님</h4>
                  <span className="text-[11px] text-[#8B8884] font-medium">{rev.role}</span>
                </div>
                <span className="text-[10px] font-mono text-[#C41E3A] font-semibold bg-[#C41E3A]/5 px-2 py-0.5 rounded">
                  {rev.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real-time stats footer block */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E5E1D8]/80 p-6 text-center mt-12 flex flex-col sm:flex-row justify-around items-center gap-4 shadow-sm" id="customer-stats">
          <div>
            <span className="text-2xl font-black text-[#C41E3A] font-mono">4.85<span className="text-xs text-[#8B8884] font-semibold"> / 5</span></span>
            <p className="text-xs text-[#666666] mt-1 font-medium">네이버 플레이스 평점</p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-[#E5E1D8]/60" />
          <div>
            <span className="text-2xl font-black text-[#333333] font-mono">18,500<span className="text-xs text-[#8B8884] font-semibold">개 +</span></span>
            <p className="text-xs text-[#666666] mt-1 font-medium">누적 주문 그릇수</p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-[#E5E1D8]/60" />
          <div>
            <span className="text-2xl font-black text-[#333333] font-mono">94%</span>
            <p className="text-xs text-[#666666] mt-1 font-medium">강남역삼 인근 재방문의사</p>
          </div>
        </div>

      </div>
    </section>
  );
}
