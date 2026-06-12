import { motion } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';

export default function WhyUs() {
  const cards = [
    {
      id: 'why-1',
      emoji: '🍜',
      title: '진하고 깊은 천연 닭 육수',
      description: '매일 아침 엄선된 신선한 생닭과 비법 약재를 가마솥에서 오랜 시간 푹 고아내어 마치 정성스러운 삼계탕을 먹는 듯한 깊고 녹진한 국물 맛을 느낄 수 있습니다. 한 입 마시는 순간 피로가 풀리는 건강한 에너지를 선사합니다.',
      tag: '30년 노하우',
      gradient: 'from-orange-50 to-amber-50'
    },
    {
      id: 'why-2',
      emoji: '🥢',
      title: '매일 손수 제면하는 쫄깃한 면발',
      description: '반죽기계로 균일하게 공기를 빼고 24시간 저온 수분 숙성을 거쳐 매일 정성스럽게 밀대로 밀어 제면합니다. 일반 밀가루면과 달리 소화가 잘 되고, 삶아도 퍼지지 않는 마지막 한 가닥까지 압도적으로 쫄깃 탱탱한 면발을 자랑합니다.',
      tag: '매일 한정 제면',
      gradient: 'from-amber-50 to-yellow-50'
    },
    {
      id: 'why-3',
      emoji: '💼',
      title: '강남역삼 직장인을 위한 점심 성지',
      description: '바쁜 직장인분들의 시간을 존중하여 주문과 동시에 화력 조리가 완료되어 평균 7분 내 서빙됩니다. 넓고 쾌적한 테이블 공간뿐만이 아니라 퇴근길 혼밥족, 혼밥 직장인들을 위해 편안하고 개별 무선 충전이 가능한 바(Bar) 형태의 좌석이 완전히 완비되어 있습니다.',
      tag: '혼밥 바 좌석 완비',
      gradient: 'from-red-50 to-orange-50'
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="why-us-header">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1 bg-[#C41E3A]/5 text-[#C41E3A] px-3 py-1 rounded-full text-xs font-bold tracking-widest font-sans uppercase mb-4"
          >
            <Sparkles size={11} className="text-[#C41E3A]" />
            What makes us special
          </motion.div>
          
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-[#333333] tracking-tight font-serif"
          >
            강남 한복판에서 <span className="text-[#C41E3A]">진짜 건강한 면 요리</span>를 드립니다
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-[#666666] text-base leading-relaxed"
          >
            대충 끓여내거나 해동해 주는 간편식과는 다릅니다. 원재료를 매일 만지는 장인의 정성을 강남역삼 직장인의 주방으로 정직하게 가져옵니다.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="why-us-grid">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              id={`why-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -8, shadow: '0 20px 25px -5px rgba(196, 30, 58, 0.05)' }}
              className="bg-white rounded-2xl p-8 border border-[#E5E1D8]/80 shadow-sm relative overflow-hidden flex flex-col h-full flex-grow group"
            >
              {/* Subtle top background decorative glow */}
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${card.id === 'why-3' ? 'from-[#C41E3A] to-[#FF5E7E]' : 'from-[#EAD8C1] to-[#C41E3A]/20'}`} />

              <div className="flex justify-between items-start mb-6">
                <span className="text-4xl filter drop-shadow-sm select-none" role="img" aria-label="emoji">
                  {card.emoji}
                </span>
                <span className="text-[11px] font-sans font-extrabold text-[#C41E3A] px-2.5 py-1 bg-[#C41E3A]/5 border border-[#C41E3A]/10 rounded-full">
                  {card.tag}
                </span>
              </div>

              <h4 className="text-xl font-bold text-[#333333] mb-4 tracking-tight group-hover:text-[#C41E3A] transition-colors duration-200 font-serif">
                {card.title}
              </h4>

              <p className="text-sm text-[#666666] leading-relaxed flex-grow">
                {card.description}
              </p>

              <div className="mt-6 pt-5 border-t border-[#F2EDE2] flex items-center justify-between text-xs text-[#8B8884] font-medium">
                <span>자세히 보기</span>
                <ChevronRight size={14} className="group-hover:translate-x-1.5 transition-transform text-[#C41E3A]" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
