import React, { useState } from 'react';
import { EXPERIENCES } from '../data/mockData';
import { ExperienceItem } from '../types';

interface ExperiencesPageProps {
  onOpenBookingModal: (exp: ExperienceItem) => void;
}

export const ExperiencesPage: React.FC<ExperiencesPageProps> = ({
  onOpenBookingModal
}) => {
  const [activeCategory, setActiveCategory] = useState<'am-thuc' | 'van-hoa' | 'thien-nhien' | 'mao-hiem' | 'wellness'>('am-thuc');

  const filtered = EXPERIENCES.filter(exp => exp.category === activeCategory);

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. TOP VISUAL BANNER & NARRATIVE HOOK */}
      <section className="relative w-full overflow-hidden bg-[#012d1d] text-white">
        <div className="w-full max-w-[1440px] mx-auto px-margin py-14 sm:py-20 relative z-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
            
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#c1ecd4] backdrop-blur-md text-xs font-mono font-semibold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">explore</span>
                <span>Di Sản Việt Wild &amp; Cultural Immersion</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white leading-tight">
                Trải Nghiệm Đỉnh Cao Giữa Đất Trời &amp; Văn Hóa Bản Địa
              </h1>
              <p className="text-sm sm:text-base text-[#86af99] max-w-2xl leading-relaxed">
                Hòa quyện tinh hoa rừng thẳm, phong vị ẩm thực bếp lửa truyền đời cùng những hải trình khám phá vượt khỏi lối mòn thông thường.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-white/10 backdrop-blur-md p-4 rounded-2xl text-white self-stretch lg:self-auto min-w-[320px] text-center font-mono">
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-[#ffdbd1]">38+</span>
                <span className="text-[10px] text-[#c1c8c2] uppercase">Trải nghiệm tuyển chọn</span>
              </div>
              <div className="flex flex-col border-x border-white/20">
                <span className="font-display font-bold text-2xl text-[#c1ecd4]">100%</span>
                <span className="text-[10px] text-[#c1c8c2] uppercase">Bản địa thực thụ</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-[#ffdcc4]">0 Rác thải</span>
                <span className="text-[10px] text-[#c1c8c2] uppercase">Chuẩn Leave No Trace</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS NAV */}
      <section className="sticky top-20 z-40 bg-[#fdfae7]/95 backdrop-blur-md shadow-xs border-b border-[#c1c8c2]/30">
        <div className="w-full max-w-[1440px] mx-auto px-margin">
          <div className="flex items-center justify-between gap-4 overflow-x-auto py-3 no-scrollbar">
            <div className="flex items-center gap-2 min-w-max">
              <button
                onClick={() => setActiveCategory('am-thuc')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === 'am-thuc'
                    ? 'bg-[#1b4332] text-white shadow-xs'
                    : 'text-[#414844] hover:bg-[#f1eedb]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">outdoor_grill</span>
                <span>1. Ẩm thực vùng miền</span>
              </button>

              <button
                onClick={() => setActiveCategory('van-hoa')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === 'van-hoa'
                    ? 'bg-[#1b4332] text-white shadow-xs'
                    : 'text-[#414844] hover:bg-[#f1eedb]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">theater_comedy</span>
                <span>2. Văn hóa &amp; Hoạt động</span>
              </button>

              <button
                onClick={() => setActiveCategory('thien-nhien')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === 'thien-nhien'
                    ? 'bg-[#1b4332] text-white shadow-xs'
                    : 'text-[#414844] hover:bg-[#f1eedb]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">forest</span>
                <span>3. Thiên nhiên thuần khiết</span>
              </button>

              <button
                onClick={() => setActiveCategory('mao-hiem')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === 'mao-hiem'
                    ? 'bg-[#1b4332] text-white shadow-xs'
                    : 'text-[#414844] hover:bg-[#f1eedb]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">kayaking</span>
                <span>4. Cuộc phiêu lưu &amp; Mạo hiểm</span>
              </button>

              <button
                onClick={() => setActiveCategory('wellness')}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === 'wellness'
                    ? 'bg-[#1b4332] text-white shadow-xs'
                    : 'text-[#414844] hover:bg-[#f1eedb]'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">self_improvement</span>
                <span>5. Sức khỏe &amp; Wellness</span>
              </button>
            </div>

            <div className="hidden xl:flex items-center gap-2 pl-4 text-xs text-[#717973] font-mono whitespace-nowrap">
              <span className="material-symbols-outlined text-[#a73918] text-[18px]">verified</span>
              <span>Bảo hiểm thám hiểm đi kèm</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCES CARDS GRID */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-10 space-y-8">
        
        {/* Category Header Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 bg-[#f7f4e1] p-6 rounded-2xl border border-[#c1c8c2]/30">
          <div className="space-y-1 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-[#a73918] font-mono font-bold block">
              {activeCategory === 'am-thuc' && 'Hương vị nguyên bản từ bếp củi lửa'}
              {activeCategory === 'van-hoa' && 'Dấu ấn di sản ngàn năm truyền tích'}
              {activeCategory === 'thien-nhien' && 'Hơi thở nguyên sơ của rừng nguyên sinh'}
              {activeCategory === 'mao-hiem' && 'Thử thách adrenaline trên từng sải bước'}
              {activeCategory === 'wellness' && 'Chữa lành thân tâm từ khoáng hoạt tự nhiên'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d]">
              {activeCategory === 'am-thuc' && 'Ẩm Thực Vùng Miền & Thu Hoạch Hoang Dã'}
              {activeCategory === 'van-hoa' && 'Văn Hóa Bản Địa & Nghi Thức Thiêng'}
              {activeCategory === 'thien-nhien' && 'Thiên Nhiên Thuần Khiết & Cân Bằng Sinh Thái'}
              {activeCategory === 'mao-hiem' && 'Cuộc Phiêu Lưu & Thám Hiểm Mạo Hiểm'}
              {activeCategory === 'wellness' && 'Sức Khỏe & Trị Liệu Bản Địa (Wellness)'}
            </h2>
            <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
              Tuyển tập những hoạt động được tổ chức độc quyền theo nhóm nhỏ, đảm bảo an toàn tuyệt đối và tôn trọng sâu sắc đời sống cộng đồng cư dân bản địa.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#012d1d] bg-white px-4 py-2 rounded-xl shadow-xs border border-[#c1c8c2]/30 shrink-0">
            <span className="material-symbols-outlined text-[#a73918] text-[18px]">verified</span>
            <span>{filtered.length} Hoạt động khả dụng</span>
          </div>
        </div>

        {/* Cards Stream */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(exp => (
            <article 
              key={exp.id}
              className="flex flex-col bg-white rounded-2xl overflow-hidden border border-[#c1c8c2]/30 shadow-xs hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f1eedb]">
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold uppercase bg-white/90 text-[#012d1d] backdrop-blur-sm shadow-xs">
                  {exp.location}
                </span>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded font-mono text-[11px] bg-[#012d1d]/90 text-white font-medium">
                  {exp.duration}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-5 justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-[#012d1d] group-hover:text-[#a73918] transition-colors leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-[#414844] line-clamp-2 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[#c1c8c2]/20 text-xs text-[#717973] font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-[#a73918]">fitness_center</span>
                      <span>Thể lực: <strong className="text-[#1c1c11]">{exp.stamina}</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px] text-[#012d1d]">inventory_2</span>
                      <span className="truncate">Trang bị: {exp.equipment}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#c1c8c2]/20 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#717973] uppercase font-mono block">Chi phí/khách</span>
                    <span className="font-display font-bold text-base text-[#a73918]">
                      {exp.price.toLocaleString('vi-VN')} ₫
                    </span>
                  </div>
                  <button 
                    onClick={() => onOpenBookingModal(exp)}
                    className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-xs"
                  >
                    Đặt chỗ ngay
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* 4. LEAVE NO TRACE & SAFETY CODES */}
      <section className="w-full bg-[#f7f4e1] py-16 px-margin border-t border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-10">
          
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center gap-2 text-[#012d1d] font-mono text-xs uppercase tracking-widest font-bold">
              <span className="material-symbols-outlined text-[20px] text-[#3f6653]">verified_user</span>
              <span>Quy Chuẩn Thám Hiểm Bền Vững</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d]">
              Nguyên Tắc "Leave No Trace" &amp; An Toàn Dã Ngoại Cốt Lõi
            </h2>
            <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
              Tại Cẩm Nang Du Lịch Di Sản Việt, mỗi bước chân lữ khách phải là lời tri ân gửi đến Mẹ Thiên Nhiên. Chúng tôi yêu cầu tất cả thành viên nghiêm cẩn tuân thủ 6 nguyên tắc cốt lõi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-5 bg-white rounded-2xl shadow-xs border border-[#c1c8c2]/30 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#012d1d]/10 text-[#012d1d] flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>
              <h3 className="font-display font-bold text-sm text-[#012d1d]">Lập Kế Hoạch &amp; Chuẩn Bị Kỹ Lưỡng</h3>
              <p className="text-xs text-[#717973] leading-relaxed">
                Nắm rõ quy định của ban quản lý rừng, thông tin thời tiết địa phương và rèn luyện thể lực tối thiểu 2 tuần trước chuyến đi.
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl shadow-xs border border-[#c1c8c2]/30 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#012d1d]/10 text-[#012d1d] flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>
              <h3 className="font-display font-bold text-sm text-[#012d1d]">Di Chuyển &amp; Cắm Trại Bền Vững</h3>
              <p className="text-xs text-[#717973] leading-relaxed">
                Chỉ bước trên lối mòn đã định sẵn. Cắm trại cách nguồn nước tự nhiên tối thiểu 60 mét để bảo vệ mạch nước ngầm.
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl shadow-xs border border-[#c1c8c2]/30 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#012d1d]/10 text-[#012d1d] flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>
              <h3 className="font-display font-bold text-sm text-[#012d1d]">Quản Lý Rác Thải Tuyệt Đối (Pack-it-out)</h3>
              <p className="text-xs text-[#717973] leading-relaxed">
                Mang ra khỏi rừng mọi thứ bạn mang vào. Thu gom cả rác hữu cơ vì chúng làm biến đổi thói quen dinh dưỡng hoang dã.
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl shadow-xs border border-[#c1c8c2]/30 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#012d1d]/10 text-[#012d1d] flex items-center justify-center font-mono font-bold text-sm">
                04
              </div>
              <h3 className="font-display font-bold text-sm text-[#012d1d]">Tôn Trọng Sự Nguyên Bản Của Cổ Vật</h3>
              <p className="text-xs text-[#717973] leading-relaxed">
                Không bẻ cành lan rừng, không khắc tên lên vách đá hay mang theo đá cuội suối về làm kỷ niệm. "Chỉ mang đi những bức ảnh đẹp".
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl shadow-xs border border-[#c1c8c2]/30 space-y-3">
              <div className="w-8 h-8 rounded-lg bg-[#012d1d]/10 text-[#012d1d] flex items-center justify-center font-mono font-bold text-sm">
                05
              </div>
              <h3 className="font-display font-bold text-sm text-[#012d1d]">Giảm Thiểu Tác Động Của Lửa Trại</h3>
              <p className="text-xs text-[#717973] leading-relaxed">
                Chỉ đốt lửa trong hố đốt chỉ định có lót khay kim loại chống cháy âm ngầm. Dập tắt hoàn toàn bằng nước trước khi rời đi.
              </p>
            </div>

            <div className="p-5 bg-[#1b4332] text-white rounded-2xl shadow-xs space-y-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center font-mono font-bold text-sm">
                06
              </div>
              <h3 className="font-display font-bold text-sm text-white">Tôn Trọng Động Vật Hoang Dã &amp; Cộng Đồng</h3>
              <p className="text-xs text-[#86af99] leading-relaxed">
                Quan sát thú rừng từ xa, không cho ăn. Tôn trọng nếp sống và phong tục thiêng của người dân tộc thiểu số khi ghé thăm bản làng.
              </p>
            </div>

          </div>

          {/* Emergency Hotline Bar */}
          <div className="p-6 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#ffdbd1] text-[#a73918] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">medical_services</span>
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-[#012d1d]">
                  Đường Dây Hỗ Trợ Khẩn Cấp &amp; Bộ Phận Giám Sát GPS 24/7
                </h4>
                <p className="text-xs text-[#717973]">
                  Tất cả đoàn thám hiểm Di Sản Việt đều được trang bị máy định vị vệ tinh Garmin inReach kết nối trung tâm cứu hộ.
                </p>
              </div>
            </div>
            <a 
              href="tel:19008899"
              className="px-6 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shadow-xs"
            >
              Hotline Cứu Hộ: 1900 8899
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};
