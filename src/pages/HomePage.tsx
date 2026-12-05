import React, { useState } from 'react';
import { DESTINATIONS, EXPERIENCES } from '../data/mockData';
import { Destination, ExperienceItem, NavigationTab } from '../types';

interface HomePageProps {
  onNavigateTab: (tab: NavigationTab) => void;
  onSelectDestination: (id: string) => void;
  onSelectExperience: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateTab,
  onSelectDestination,
  onSelectExperience
}) => {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [departureDate, setDepartureDate] = useState('2025-04-15');
  const [tripType, setTripType] = useState('trekking');
  const [teamSize, setTeamSize] = useState('2');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadReceived, setLeadReceived] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigateTab('destinations');
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadEmail) return;
    setLeadReceived(true);
    setTimeout(() => {
      setLeadReceived(false);
      setLeadEmail('');
    }, 4000);
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. HERO SECTION WITH EXPEDITION SEARCH OVERLAY */}
      <section className="relative w-full pt-16 pb-20 md:pb-28 bg-[#012d1d] overflow-hidden text-white">
        {/* Background Visual Layer with Scrim */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBprj28_jTuTRfyfZjqgghqTXz4IMVt5l1MC27qtATx-YB8LH5xoxI1K7AdJs7FbP8QThgsB6ioUbxTXiA-YIOIGEFp1VpMGNAsGelwASNdyQIy-d4pfYzr-6uztzSRsnpD7VgwJA49A9qMPuUd8MKRuuNSqPNMrVwaLiwxvACnGoW3m3KmkZ-MgFqko1glNeFQvOsr44N0BKf-8iZjQTQvlZyIhaSuxgXbQ1A2PoTROs0HMpzbdMOT"
            alt="Toàn cảnh núi rừng di sản Việt Nam"
            className="w-full h-full object-cover opacity-45 mix-blend-luminosity scale-105 transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d] via-[#012d1d]/60 to-[#012d1d]/30"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#012d1d]/40 to-[#012d1d]"></div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-margin flex flex-col items-center">
          
          {/* Overline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1b4332]/80 backdrop-blur-md rounded-full mb-6 border border-[#c1ecd4]/20 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#fe7952] animate-ping"></span>
            <span className="w-2 h-2 rounded-full bg-[#fe7952] -ml-2.5"></span>
            <span className="font-mono text-xs text-[#c1ecd4] uppercase tracking-wider font-semibold">
              Hành trình thám hiểm mùa khô 2025
            </span>
          </div>

          {/* Core Hero Headline */}
          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-center max-w-4xl tracking-tight mb-4 text-balance leading-tight">
            Đánh Thức Bản Lĩnh Khám Phá Cùng Thiên Nhiên Hoang Sơ
          </h1>

          <p className="font-body text-sm sm:text-base lg:text-lg text-[#86af99] text-center max-w-2xl mb-10 leading-relaxed">
            Chạm vào sự nguyên bản của đất trời. Dẫn đầu những lộ trình băng rừng, vượt thác và cắm trại trên đỉnh non ngàn biệt lập dành cho nhà phiêu lưu đích thực.
          </p>

          {/* Expedition Modular Search Matrix */}
          <div className="w-full max-w-5xl bg-white/95 backdrop-blur-xl p-4 sm:p-6 rounded-2xl shadow-2xl text-[#1c1c11]">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              
              {/* Destination Field */}
              <div className="lg:col-span-3 flex flex-col gap-1 text-left">
                <label className="font-display font-semibold text-xs text-[#717973] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#012d1d]">explore</span> 
                  Điểm đến hoang dã
                </label>
                <div className="relative">
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Phong Nha, Tà Xùa, Fansipan..."
                    className="w-full h-11 pl-3 pr-8 bg-[#f7f4e1] rounded-lg text-xs font-body text-[#1c1c11] placeholder:text-[#717973]/70 focus:outline-none focus:bg-white border border-[#c1c8c2]/30"
                  />
                  <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-[#717973] pointer-events-none">
                    pin_drop
                  </span>
                </div>
              </div>

              {/* Departure Date */}
              <div className="lg:col-span-2 flex flex-col gap-1 text-left">
                <label className="font-display font-semibold text-xs text-[#717973] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#012d1d]">calendar_month</span> 
                  Khởi hành
                </label>
                <input 
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full h-11 px-3 bg-[#f7f4e1] rounded-lg text-xs font-body text-[#1c1c11] focus:outline-none focus:bg-white border border-[#c1c8c2]/30"
                />
              </div>

              {/* Trip Type Selector */}
              <div className="lg:col-span-3 flex flex-col gap-1 text-left">
                <label className="font-display font-semibold text-xs text-[#717973] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#012d1d]">hiking</span> 
                  Thể loại chuyến đi
                </label>
                <div className="relative">
                  <select 
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value)}
                    className="w-full h-11 pl-3 pr-8 bg-[#f7f4e1] rounded-lg text-xs font-body text-[#1c1c11] focus:outline-none focus:bg-white appearance-none cursor-pointer border border-[#c1c8c2]/30"
                  >
                    <option value="trekking">Trekking Rừng Nguyên Sinh</option>
                    <option value="mountaineering">Leo Núi &amp; Chinh Phục Đỉnh</option>
                    <option value="camping">Cắm Trại Đêm Ngân Hà</option>
                    <option value="eco">Khám Phá Sinh Thái &amp; Hang Động</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-[#717973] pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Participant Counter */}
              <div className="lg:col-span-2 flex flex-col gap-1 text-left">
                <label className="font-display font-semibold text-xs text-[#717973] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#012d1d]">groups</span> 
                  Đoàn thám hiểm
                </label>
                <div className="relative">
                  <select 
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="w-full h-11 pl-3 pr-8 bg-[#f7f4e1] rounded-lg text-xs font-body text-[#1c1c11] focus:outline-none focus:bg-white appearance-none cursor-pointer border border-[#c1c8c2]/30"
                  >
                    <option value="1">1 Người (Độc hành)</option>
                    <option value="2">2 - 4 Người (Nhóm nhỏ)</option>
                    <option value="5">5 - 8 Người (Đội chuyên)</option>
                    <option value="10">8+ Người (Tổ chức riêng)</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-[#717973] pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Execution Button */}
              <div className="lg:col-span-2">
                <button 
                  type="submit"
                  className="w-full h-11 px-4 bg-[#a73918] text-white font-display font-semibold text-xs sm:text-sm rounded-lg shadow-md hover:bg-[#862201] transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
                >
                  <span>Khám Phá Ngay</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>

            </form>

            {/* Quick Filter Indicators */}
            <div className="flex flex-wrap items-center gap-2 pt-4 mt-3 border-t border-[#c1c8c2]/20 text-xs">
              <span className="font-mono text-[11px] text-[#717973] uppercase tracking-wider">Xu hướng tìm:</span>
              <button 
                onClick={() => { setSearchQuery('Tà Xùa'); onNavigateTab('destinations'); }}
                className="px-2.5 py-1 bg-[#ece9d6] hover:bg-[#012d1d] hover:text-white rounded-full text-xs text-[#414844] transition-colors cursor-pointer"
              >
                Tà Xùa mùa mây
              </button>
              <button 
                onClick={() => { setSearchQuery('Sơn Đoòng'); onNavigateTab('destinations'); }}
                className="px-2.5 py-1 bg-[#ece9d6] hover:bg-[#012d1d] hover:text-white rounded-full text-xs text-[#414844] transition-colors cursor-pointer"
              >
                Hang Sơn Đoòng &amp; Én
              </button>
              <button 
                onClick={() => { setSearchQuery('Fansipan'); onNavigateTab('destinations'); }}
                className="px-2.5 py-1 bg-[#ece9d6] hover:bg-[#012d1d] hover:text-white rounded-full text-xs text-[#414844] transition-colors cursor-pointer"
              >
                Kỳ Quan Fansipan 3.143m
              </button>
              <button 
                onClick={() => { setSearchQuery('Cát Bà'); onNavigateTab('destinations'); }}
                className="px-2.5 py-1 bg-[#ece9d6] hover:bg-[#012d1d] hover:text-white rounded-full text-xs text-[#414844] transition-colors cursor-pointer"
              >
                Đảo Cát Bà bí mật
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. IMPACT SPEED STATS BAR */}
      <section className="w-full bg-[#ece9d6] py-8 border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            <div className="flex items-center gap-4 p-4 bg-white/80 rounded-xl border border-[#c1c8c2]/30 shadow-xs">
              <div className="w-12 h-12 rounded-lg bg-[#c1ecd4] flex items-center justify-center text-[#012d1d] shrink-0">
                <span className="material-symbols-outlined text-[24px]">terrain</span>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-[#012d1d] tracking-tight">+120</div>
                <div className="text-xs text-[#414844]">Địa danh nguyên sơ độc quyền</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white/80 rounded-xl border border-[#c1c8c2]/30 shadow-xs">
              <div className="w-12 h-12 rounded-lg bg-[#ffdbd1] flex items-center justify-center text-[#a73918] shrink-0">
                <span className="material-symbols-outlined text-[24px]">footprint</span>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-[#a73918] tracking-tight">45.000+</div>
                <div className="text-xs text-[#414844]">Nhà thám hiểm đồng hành</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white/80 rounded-xl border border-[#c1c8c2]/30 shadow-xs">
              <div className="w-12 h-12 rounded-lg bg-[#ffdcc4] flex items-center justify-center text-[#3f1d00] shrink-0">
                <span className="material-symbols-outlined text-[24px]">star</span>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-[#3f1d00] tracking-tight">98%</div>
                <div className="text-xs text-[#414844]">Đánh giá chuẩn 5 sao trọn vẹn</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-white/80 rounded-xl border border-[#c1c8c2]/30 shadow-xs">
              <div className="w-12 h-12 rounded-lg bg-[#c1ecd4] flex items-center justify-center text-[#1b4332] shrink-0">
                <span className="material-symbols-outlined text-[24px]">nest_eco_leaf</span>
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-[#1b4332] tracking-tight">100%</div>
                <div className="text-xs text-[#414844]">Cam kết sinh thái không rác thải</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. SEASONAL TRENDING DESTINATIONS (BENTO-STYLE) */}
      <section className="w-full py-16 bg-[#fdfae7]">
        <div className="max-w-[1440px] mx-auto px-margin">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#a73918] block mb-1">
                Khám phá địa lý Việt Nam
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#012d1d] tracking-tight">
                Điểm Đến Thịnh Hành Mùa Này
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#414844] max-w-md leading-relaxed">
              Thời tiết lý tưởng nhất trong năm cho các cung đường hoang dã. Đã được khảo sát trắc địa an toàn và giấy phép lữ hành sinh thái.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            
            {/* Major Card: Phong Nha (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group border border-[#c1c8c2]/30">
              <div className="relative w-full h-80 sm:h-96 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6AJEe5AeX2iBvKMsRKs0HRyhL-Y4M038PYwIyjJErhxuTwmSkHQ5NRQPcCWIJRL5b9o12Y5n0QB5ggzblhk_ecMy0YuMnpDmoHDtp4TShBgWbqq_1OStnlJw6cLO7xQQ3RXil7LxA7HmTg9ECRTfOidx5eoJFiyUEHvrQ6z4tgbKw2qstTpmK803m_MwMneJN0WgHcL_6ETVyilg1aMOLaCxlLglf73scY_t_BvJonDdEGCGt8fmh" 
                  alt="Vườn Quốc Gia Phong Nha - Kẻ Bàng"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/90 via-[#012d1d]/30 to-transparent"></div>
                
                {/* Floating Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs text-[#012d1d] font-bold shadow-xs">
                    22°C • Khô ráo
                  </span>
                  <span className="px-3 py-1 bg-[#a73918] text-white rounded-full text-xs font-bold shadow-xs">
                    Cấp độ: Thử thách
                  </span>
                </div>

                {/* Bottom Title on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs uppercase tracking-wider text-[#c1ecd4] font-mono block">
                    Quảng Bình • Di sản UNESCO
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                    Vườn Quốc Gia Phong Nha - Kẻ Bàng
                  </h3>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1">
                <p className="text-sm text-[#414844] line-clamp-2 mb-4 leading-relaxed">
                  Chinh phục hệ thống hang động cổ đại 400 triệu năm, vượt thung lũng Sinh Tồn, bơi qua sông ngầm nguyên sơ dưới mái vòm đá vôi hùng vĩ.
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[#c1c8c2]/30">
                  <div className="flex items-center gap-4 text-xs text-[#717973] font-mono">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">schedule</span> 3 Ngày 2 Đêm
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">route</span> 28 km Trek
                    </span>
                  </div>
                  <button 
                    onClick={() => onSelectDestination('phong-nha-ke-bang')}
                    className="px-4 py-2 bg-[#012d1d] text-white text-xs font-semibold rounded-lg hover:bg-[#1b4332] transition-colors cursor-pointer"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary Card: Fansipan (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group border border-[#c1c8c2]/30">
              <div className="relative w-full h-64 sm:h-72 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAspAKSqyXMedCy56e7UjNIrQ25VDEIHBVH3X1wkZb9m_9mz460NJqOgU70azFFxFkDTCVeyHyGA2RvTn0h_0hJ22FjglB7KJGtrbaOv_oGFaPi3jGB3Z-7d5swr3O2SUDp9RV-k-zC71PDRunXyM9fyN43gHQXS0A_BLYPQfE6fU38EUzcKAsinIXFMnE1EfAuBOVzax4Xa9LHSNDVANxbxMxB827IECFTdSLxu9MiGv-C5axuAxHM_3-4htKUDIjqJg" 
                  alt="Dãy Hoàng Liên Sơn &amp; Fansipan"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/90 via-[#012d1d]/30 to-transparent"></div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs text-[#012d1d] font-bold shadow-xs">
                    8°C • Lạnh sâu
                  </span>
                  <span className="px-3 py-1 bg-[#5f2f00] text-white rounded-full text-xs font-bold shadow-xs">
                    Độ khó: 4/5
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs uppercase tracking-wider text-[#c1ecd4] font-mono block">
                    Lào Cai • Nóc nhà Đông Dương
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                    Dãy Hoàng Liên Sơn &amp; Fansipan
                  </h3>
                </div>
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <p className="text-sm text-[#414844] line-clamp-2 mb-4 leading-relaxed">
                  Cung đường leo bộ truyền thống qua rừng thảo quả và trảng tre gai để chạm tay vào cột mốc 3.143m kiêu hãnh.
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[#c1c8c2]/30">
                  <span className="text-xs text-[#717973] font-mono">
                    Độ cao: 3.143m
                  </span>
                  <button 
                    onClick={() => onSelectDestination('fansipan')}
                    className="px-4 py-2 bg-[#012d1d] text-white text-xs font-semibold rounded-lg hover:bg-[#1b4332] transition-colors cursor-pointer"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Smaller Cards */}
            {/* Card 3: Phú Quý */}
            <div className="lg:col-span-4 bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col border border-[#c1c8c2]/30 group">
              <div className="relative w-full h-52 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtABSV79senFI3hBlQjl9f-wWLDwiKN8HIHjQr9broHXR6fDnEGzuu9TzwvRfXoDjQLpF6hYLtv6zFBBoU6L1m5i3rQxhvekWH3IBN11ZFzggBXiaLsmgy0C5wS8WCUUVrI30zcVFAL_q1aoBesh7kZsfe7CWUfwir2AXfXJQuZW9VHrD1oUo76OA6KbN-YM6hAwUk8__z5eTT2o9o8pi-RAXkt2en7wOqgC5ePFTXJvIk09E2F0RA" 
                  alt="Đảo Phú Quý"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 via-transparent to-transparent"></div>
                <span className="absolute top-3 left-3 px-2 py-0.5 bg-white/90 rounded text-[11px] font-bold text-[#012d1d]">
                  28°C • Nắng biển
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-display font-bold text-base text-white">Đảo Phú Quý Hoang Sơ</h4>
                  <span className="text-[11px] text-[#c1ecd4]">Bình Thuận • Tiền Tiêu</span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between text-xs">
                <span className="text-[#414844] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#a73918]">kayaking</span> Lặn ngắm rạn san hô
                </span>
                <button 
                  onClick={() => onSelectDestination('phu-quy')}
                  className="text-[#012d1d] font-bold hover:underline"
                >
                  Chi tiết →
                </button>
              </div>
            </div>

            {/* Card 4: Tà Xùa */}
            <div className="lg:col-span-4 bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col border border-[#c1c8c2]/30 group">
              <div className="relative w-full h-52 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuARGnTGZyDOYycTNIN27oQvGwNYTt4LEfifzP8259DkRSCV6RCeVfb3LZcEPO7XiiPLTobnmurMeeGiNhAJpEYwx04P-S-z6nr5m1CC56tBWsq6J6UlYV0_4zdec7dTph7V01UtTgFmIiYV_eVlMFJt54Ao5e2i6WR5pCXCpJAEKMCbKO1j3M241rzaIWLr88eY74EdFu1kRJHxsq4Nr8slgcSMgqwivkClJi5uabP67OFNm36B12sk" 
                  alt="Cao Nguyên Tà Xùa Săn Mây"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 via-transparent to-transparent"></div>
                <span className="absolute top-3 left-3 px-2 py-0.5 bg-white/90 rounded text-[11px] font-bold text-[#012d1d]">
                  14°C • Biển mây
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-display font-bold text-base text-white">Cao Nguyên Tà Xùa Săn Mây</h4>
                  <span className="text-[11px] text-[#c1ecd4]">Bắc Yên • Sơn La</span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between text-xs">
                <span className="text-[#414844] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#a73918]">cloud</span> Sống lưng khủng long
                </span>
                <button 
                  onClick={() => onSelectDestination('chieng-den')}
                  className="text-[#012d1d] font-bold hover:underline"
                >
                  Chi tiết →
                </button>
              </div>
            </div>

            {/* Card 5: Thác Bản Giốc */}
            <div className="lg:col-span-4 bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col border border-[#c1c8c2]/30 group">
              <div className="relative w-full h-52 overflow-hidden">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCACCtbDLqqQ8UyookwPeDnVbjY5ujK9vxchjrVgkDeVcXy1OiJdt3yEj39mUCJTouXJmh80i0odRW6AGBLO0LfTGfTZXdd7ILd0UhUbKS5jtrMGUgLz2uk2Myq-hRuMzeKvD8AODS5mHd6sJW-uH669JV3kXshib6ya62_zQT-7ezeORFhlbJxwbtK3epo2r309lXfiQ9qeu0t2akMmyI06NNmfct2XKjY8NGklySDmAeX7cc5D1JP" 
                  alt="Kỳ Quan Thác Bản Giốc"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 via-transparent to-transparent"></div>
                <span className="absolute top-3 left-3 px-2 py-0.5 bg-white/90 rounded text-[11px] font-bold text-[#012d1d]">
                  20°C • Mát lành
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-display font-bold text-base text-white">Kỳ Quan Thác Bản Giốc</h4>
                  <span className="text-[11px] text-[#c1ecd4]">Trùng Khánh • Cao Bằng</span>
                </div>
              </div>
              <div className="p-4 flex items-center justify-between text-xs">
                <span className="text-[#414844] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#a73918]">water_drop</span> Vực thác đa tầng
                </span>
                <button 
                  onClick={() => onNavigateTab('atlas')}
                  className="text-[#012d1d] font-bold hover:underline"
                >
                  Chi tiết →
                </button>
              </div>
            </div>

          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => onNavigateTab('atlas')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">travel_explore</span>
              <span>Khám Phá Toàn Bộ 60+ Tọa Độ Atlas Di Sản</span>
            </button>
          </div>

        </div>
      </section>

      {/* 4. SIGNATURE EXPERIENCES COLLECTION */}
      <section className="w-full py-16 bg-[#f1eedb]">
        <div className="max-w-[1440px] mx-auto px-margin">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-widest text-[#012d1d] block mb-1">
              Bộ Sưu Tập Trải Nghiệm Tiêu Biểu
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d] tracking-tight mb-2">
              Không Đơn Thuần Là Du Lịch, Đây Là Thử Thách
            </h2>
            <p className="text-xs sm:text-sm text-[#414844]">
              Các hành trình được thiết kế theo tiêu chuẩn an toàn quốc tế, dẫn dắt bởi chuyên gia sinh tồn và nhà khoa học địa chất.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Experience 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all p-4 flex flex-col group border border-[#c1c8c2]/30">
              <div className="w-full h-52 rounded-xl overflow-hidden mb-4 relative bg-[#f1eedb]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsjx5LNpQzSH6OhJi75Gt38goakuIXYE78-SAYpMWyWUx6NykNGpFUbImFDwcHXUyBUqeKsCAm3pwZ1cWUTmKlvuigBpDVZwOEHJa9cIoPQjNHNPD2Iie6f2fAfevOsX5VgOTJFwip0a3dO0GkTJ6EDr6Y6wKLWbH2Y_TFxsXlfR5V2cHjJCxwn78UOqDpCOHFWxgAy3BVlxIZ2J9WbKSwXzsKlJwdx4btvCNag8oKKLeQDkmcAdc7" 
                  alt="Trekking Băng Rừng Nguyên Sinh"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#012d1d]">
                  <span className="material-symbols-outlined text-[18px]">hiking</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-[#a73918] font-mono font-bold uppercase tracking-wider block">
                    Thực Địa Rừng Sâu
                  </span>
                  <h3 className="font-display font-bold text-base text-[#012d1d] mt-1 mb-2">
                    Trekking Băng Rừng Nguyên Sinh
                  </h3>
                  <p className="text-xs text-[#414844] leading-relaxed line-clamp-3">
                    Lội qua các khe suối ngầm, học kỹ năng định vị la bàn và nhận biết thảm thực vật dược liệu cổ truyền.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#c1c8c2]/20 flex items-center justify-between">
                  <span className="text-[11px] text-[#717973] font-mono">2 - 4 ngày</span>
                  <button 
                    onClick={() => onNavigateTab('experiences')}
                    className="text-xs font-semibold text-[#012d1d] hover:text-[#a73918] flex items-center gap-0.5 cursor-pointer"
                  >
                    Chi tiết <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all p-4 flex flex-col group border border-[#c1c8c2]/30">
              <div className="w-full h-52 rounded-xl overflow-hidden mb-4 relative bg-[#f1eedb]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7JqvmewB9ANy1omaiM05DZYq8nV_EFdODd5R35IteOJa7bQXkfVCjWjcJUeEkjizD9uqeZctfQDuoSTd9iN62RJzjynnImB5LoMr9XQxN2s8GBQlRFQoxkO4ueNBseBJNCi9_xufjOs46faL0QBV00kDUfodE5jQGbkaNj9KdBkssPQ8EghlHoK5TLo4sz9w7z6GWZhIn-WTGph-7KGQzTR30eLaI2WqdM343mo2-SIBAcRmDHh9A" 
                  alt="Chèo SUP Trên Hồ Trên Núi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#012d1d]">
                  <span className="material-symbols-outlined text-[18px]">kayaking</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-[#a73918] font-mono font-bold uppercase tracking-wider block">
                    Hồ Thượng Ngàn
                  </span>
                  <h3 className="font-display font-bold text-base text-[#012d1d] mt-1 mb-2">
                    Chèo SUP Trên Hồ Trên Núi
                  </h3>
                  <p className="text-xs text-[#414844] leading-relaxed line-clamp-3">
                    Lướt nhẹ giữa làn sương mai lững lờ trên mặt hồ Tuyền Lâm hoặc Ba Bể, tận hưởng không gian tĩnh lặng tuyệt đối.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#c1c8c2]/20 flex items-center justify-between">
                  <span className="text-[11px] text-[#717973] font-mono">1 - 2 ngày</span>
                  <button 
                    onClick={() => onNavigateTab('experiences')}
                    className="text-xs font-semibold text-[#012d1d] hover:text-[#a73918] flex items-center gap-0.5 cursor-pointer"
                  >
                    Chi tiết <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Experience 3 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all p-4 flex flex-col group border border-[#c1c8c2]/30">
              <div className="w-full h-52 rounded-xl overflow-hidden mb-4 relative bg-[#f1eedb]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOzXcjqwVlr_GKMOTgIwhr7JHRvH3S7QwAHBJhbwzrlC_I_N5W6n28legcdGp162-sho6v5ydYnclb5hVvORpavCl16ouHbfylMGolhrAiKsECnHk7u_Zz7BMEjea5NW_FUaYhXEsaU5bk2anZDynx2ofvT7vCUSoVG93-myTNujpxtiZ8stLjaGRecRnw8GyDEC4107Lsrfz5ZLMe5fK3mu2-bd2ObWc-bZ6bUSRVJxLHDIjvU0xb" 
                  alt="Cắm Trại Ngắm Dải Ngân Hà"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#012d1d]">
                  <span className="material-symbols-outlined text-[18px]">camping</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-[#a73918] font-mono font-bold uppercase tracking-wider block">
                    Thiên Văn Dã Ngoại
                  </span>
                  <h3 className="font-display font-bold text-base text-[#012d1d] mt-1 mb-2">
                    Cắm Trại Ngắm Dải Ngân Hà
                  </h3>
                  <p className="text-xs text-[#414844] leading-relaxed line-clamp-3">
                    Dựng lều trên những cao nguyên không ô nhiễm ánh sáng, ngắm nhìn vòm trời sao lấp lánh bên bếp lửa bập bùng.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#c1c8c2]/20 flex items-center justify-between">
                  <span className="text-[11px] text-[#717973] font-mono">Đêm cuối tuần</span>
                  <button 
                    onClick={() => onNavigateTab('experiences')}
                    className="text-xs font-semibold text-[#012d1d] hover:text-[#a73918] flex items-center gap-0.5 cursor-pointer"
                  >
                    Chi tiết <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Experience 4 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all p-4 flex flex-col group border border-[#c1c8c2]/30">
              <div className="w-full h-52 rounded-xl overflow-hidden mb-4 relative bg-[#f1eedb]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDByCdBmziyHinycBdqIHbWkLl1K9RmnV1JRPpx_oGCsdw8gVM4qsAEPvewiO8buGstxhGG9XwDFPcMdghZJLQL2dBt0yrJP3_0At9U07drq4lGhHYPXEr-xKGcBFm8oOyFFQaTNeLxpcINBw1VxUfa_Ey-3WCzIaAxHz-dYjEMeKzBmCDkWccZJVRCMi8D3gMHSFsYlxMaqU1WhYjeaiiO4lmuFrM9QbYSWC0XnDSvtsu8LoCZZfY3" 
                  alt="Tour Thám Hiểm Hang Động Sâu"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#012d1d]">
                  <span className="material-symbols-outlined text-[18px]">explore</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] text-[#a73918] font-mono font-bold uppercase tracking-wider block">
                    Thám Hiểm Lòng Đất
                  </span>
                  <h3 className="font-display font-bold text-base text-[#012d1d] mt-1 mb-2">
                    Tour Thám Hiểm Hang Động Sâu
                  </h3>
                  <p className="text-xs text-[#414844] leading-relaxed line-clamp-3">
                    Đu dây Abseiling vách dựng đứng 80m, luồn qua thạch nhũ triệu năm và bơi qua các dòng sông ngầm kỳ bí.
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#c1c8c2]/20 flex items-center justify-between">
                  <span className="text-[11px] text-[#717973] font-mono">3 - 5 ngày</span>
                  <button 
                    onClick={() => onNavigateTab('experiences')}
                    className="text-xs font-semibold text-[#012d1d] hover:text-[#a73918] flex items-center gap-0.5 cursor-pointer"
                  >
                    Chi tiết <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. EXCLUSIVE BENEFITS */}
      <section className="w-full py-16 bg-[#fdfae7]">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#a73918] block">
                Chuẩn mực phiêu lưu
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#012d1d] tracking-tight">
                An Tâm Tiến Bước Cùng Bộ Đặc Quyền Riêng
              </h2>
              <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
                Khác biệt của Cẩm Nang Du Lịch Di Sản Việt nằm ở sự chuẩn bị khắt khe nhất về an toàn và bảo tồn. Bạn tự do bứt phá giới hạn cá nhân, phần còn lại đã có đội ngũ chuyên gia đảm nhiệm.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex gap-4 p-4 bg-white rounded-xl border border-[#c1c8c2]/30">
                  <div className="w-10 h-10 rounded-lg bg-[#012d1d] text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">map</span>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#012d1d] mb-0.5">Bản Đồ Offline Chi Tiết Độc Lập</h4>
                    <p className="text-xs text-[#717973]">Tích hợp toạ độ GPS vệ tinh, trạm nước sạch, điểm cắm trại khẩn cấp và đường mòn không cần sóng.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-xl border border-[#c1c8c2]/30">
                  <div className="w-10 h-10 rounded-lg bg-[#012d1d] text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">person_pin_circle</span>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#012d1d] mb-0.5">Hướng Dẫn Viên Bản Địa Bản Xứ</h4>
                    <p className="text-xs text-[#717973]">Người con của núi rừng hiểu từng gốc cây, dòng chảy, sở hữu chứng chỉ cứu hộ quốc tế WFR.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 bg-white rounded-xl border border-[#c1c8c2]/30">
                  <div className="w-10 h-10 rounded-lg bg-[#012d1d] text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">health_and_safety</span>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#012d1d] mb-0.5">Bảo Hiểm Thám Hiểm Toàn Diện 2 Tỷ VNĐ</h4>
                    <p className="text-xs text-[#717973]">Gói bảo hiểm mạo hiểm bao gồm chi phí ứng cứu địa hình hiểm trở và hỗ trợ y tế chuyên dụng 24/7.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tactical UI Visual Preview */}
            <div className="lg:col-span-7 relative">
              <div className="relative w-full h-[440px] rounded-3xl overflow-hidden shadow-xl bg-[#1b4332]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFnYmphZZkTq_LIQTqJw3s10-xWS8iRLcdOk0aae5ruJzfBwPCiNQ_p68q1UYGc0MylVSIyYOLwkon8B_gDOWzERXlqW1kpnDUPrRUrgpu1ipGWSCQTSa7VXhgtN6InZWcVU5HluCdoeVsCG79ajj4bp3O3Aw7TOJw9-aBSyqUMqCGfIEFcU-zjwy75SkWY4Yk8b5DPkxoDqHvgCNsH2k77pnugWxu3jbrJVyZyZTcUUYv6WmeefPo" 
                  alt="Hướng dẫn viên và máy định vị vệ tinh Garmin InReach"
                  className="w-full h-full object-cover mix-blend-overlay opacity-80" 
                />

                {/* Floating Telemetry Box */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#ffdbd1] text-[#3b0900] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">satellite_alt</span>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase text-[#717973]">Kênh cứu hộ vệ tinh TerraGuard</div>
                      <div className="font-display font-bold text-xs sm:text-sm text-[#012d1d]">Tần số Garmin InReach: 144.800 MHz</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#1b4332] animate-pulse"></span>
                    <span className="text-xs font-bold text-[#1b4332]">Trực ban 24/7 Sẵn sàng</span>
                  </div>
                </div>

                {/* Coordinate Chip */}
                <div className="absolute top-6 right-6 px-3.5 py-2 bg-[#012d1d]/90 text-white backdrop-blur-md rounded-xl font-mono text-xs flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#c1ecd4]">signal_cellular_alt</span>
                  <span>GPS: 22.3039° N, 103.7750° E</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. TRAVELER TESTIMONIALS */}
      <section className="w-full py-16 bg-[#f7f4e1] border-t border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto px-margin">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#a73918] block mb-1">
                Cảm xúc người đi trước
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d] tracking-tight">
                Tiếng Lòng Từ Những Kẻ Lữ Hành
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg text-[#012d1d]">4.96 / 5.0</span>
              <span className="text-xs text-[#717973]">(Hơn 3.200 nhật ký thực tế)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Review 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-[#c1c8c2]/30 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-[#a73918]">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i} className="text-base">{star}</span>
                  ))}
                </div>
                <p className="text-sm text-[#1c1c11] italic leading-relaxed">
                  "Chuyến đi Sơn Đoòng cùng Cẩm Nang Du Lịch Di Sản Việt là trải nghiệm thay đổi góc nhìn cuộc sống của tôi. Đội ngũ porter người bản địa ấm áp, đồ ăn nóng sốt giữa rừng sâu và tinh thần bảo vệ thiên nhiên không để lại một cọng rác nào làm tôi vô cùng xúc động."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-[#c1c8c2]/20 mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjiuiIGj3NR9TEcMSYsme9o-fR-F331nrAbh5HLXO4BKEwpk16-vUzX3pLGWHa5WIN-iRF7IHy6Gsyq-wXCvV7PJ15ZSQmci2iVSQNhPgQJ2pfQ8LdS4fN-57YOskLMzKEe47wngStlSzr_0KHVJXUTQ5bOpYYzN6zaUlXxTAyUCXUdgAoP_G66pGVWFCzeTTwsO_eDHoJ2-i0wktAIHeUQV11gXW-2JV_rW-goNmUwUbZojTJ9VdF" 
                  alt="Lê Mai Anh" 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-display font-bold text-xs text-[#012d1d]">Lê Mai Anh</h5>
                  <span className="text-[11px] text-[#717973]">Nhiếp ảnh gia tự do • Hà Nội</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-[#c1c8c2]/30 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-[#a73918]">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i} className="text-base">{star}</span>
                  ))}
                </div>
                <p className="text-sm text-[#1c1c11] italic leading-relaxed">
                  "Tôi ấn tượng nhất là tính kỷ luật và sự chuẩn bị y tế bài bản. Khi một thành viên trong đoàn có dấu hiệu hạ thân nhiệt ở đỉnh Tà Xùa, hướng dẫn viên đã xử lý chỉ trong 5 phút. Đi thám hiểm phải chọn đơn vị chuyên nghiệp như thế này."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-[#c1c8c2]/20 mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgSgmc2-ylK5cPJUyDg5lSJE4Wp6gr5B8lAIGjjGRfveQa7U6jyvYltfyewkKhs4wz8oggaQTY24CqMag1tKXdwmx8jfZxTVvAZoMx2fL3SjdhLBGXFm5h9SqGX2Rgh-McG1xKZta6PgKN64am7R4LyOWaJQ7801IGgOxT2zK8oRtZ_4GouQvPUq4RVwKlkCNS0mH4oxBuTdwC93Y19d9-plwPucibP0p_9uJuCqDXhI-8hmiXqpuW" 
                  alt="Trần Hoàng Long" 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-display font-bold text-xs text-[#012d1d]">Trần Hoàng Long</h5>
                  <span className="text-[11px] text-[#717973]">Trail Runner &amp; Kỹ sư • TP.HCM</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-[#c1c8c2]/30 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex text-[#a73918]">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i} className="text-base">{star}</span>
                  ))}
                </div>
                <p className="text-sm text-[#1c1c11] italic leading-relaxed">
                  "Đảo Phú Quý và Côn Đảo qua lăng kính Cẩm Nang Du Lịch Di Sản Việt hoàn toàn khác du lịch đại trà. Chúng tôi chèo kayak ra các bãi đá chưa có tên, lặn tự do ngắm rùa biển đẻ trứng. Cảm giác hòa vào nhịp thở của tự nhiên thật kỳ diệu!"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-[#c1c8c2]/20 mt-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWj1dC5ruOMlEN7lJgwYCzI190s7FCx8Yt3OGqkGXOwdkusEEC4tPDmlQFSSdfdDQd-TR6v02B_BccWhAOskPQxLGEz-4NCniWuy8XXdZO9fdL4VlsVovZxmk9ZO_VEfrBgJjCvBNKroj9Caug67_xhFw9zYJ5WjHayjuYHq7fCvdWZ9SBQybymPPtkFKGhRTcN7HP2-QMxkaNGFyMyaO_L2OApCEqjXusr8MO5fbRPnL5Jd4AN_gE" 
                  alt="Nguyễn Thu Thảo" 
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-display font-bold text-xs text-[#012d1d]">Nguyễn Thu Thảo</h5>
                  <span className="text-[11px] text-[#717973]">Travel Blogger • Đà Nẵng</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. SPRING EXPEDITION FIELD GUIDE CALL-TO-ACTION */}
      <section className="w-full py-16 bg-[#fdfae7]">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="relative rounded-3xl bg-[#1b4332] overflow-hidden p-6 sm:p-12 text-white shadow-xl">
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#a73918] text-white rounded-full font-mono text-xs uppercase tracking-wider">
                  Phiên bản Mùa Xuân 2025
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
                  Nhận Miễn Phí Bộ Cẩm Nang Trekking: Bí Kíp &amp; Toạ Độ Ẩn
                </h2>
                <p className="text-xs sm:text-sm text-[#86af99] max-w-2xl leading-relaxed">
                  Tài liệu độc quyền 86 trang chuẩn bị kỹ năng sinh tồn, danh sách trang bị tối giản (Ultralight Gear), và 12 cung đường ngắm hoa đỗ quyên đỉnh Fansipan ít người biết đến.
                </p>

                {/* Lead Form */}
                <form onSubmit={handleLeadSubmit} className="flex flex-col sm:flex-row gap-2 max-w-lg pt-2">
                  <input 
                    type="email"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    placeholder="Nhập email để tải tài liệu PDF (34MB)..."
                    required
                    className="flex-1 h-12 px-4 bg-white text-[#1c1c11] text-xs rounded-xl focus:outline-none placeholder:text-[#717973]"
                  />
                  <button 
                    type="submit"
                    className="h-12 px-6 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold text-xs sm:text-sm rounded-xl transition-all whitespace-nowrap cursor-pointer shadow-sm"
                  >
                    Nhận Cẩm Nang Ngay
                  </button>
                </form>

                {leadReceived && (
                  <div className="text-xs text-[#c1ecd4] font-medium flex items-center gap-1.5 animate-fadeIn">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Đã gửi đường link tải cẩm nang PDF &amp; toạ độ GPX vào email của bạn!
                  </div>
                )}

                <p className="text-[11px] text-[#86af99]/80 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px]">lock</span>
                  Bảo mật tuyệt đối. Tải về tức thì kèm file toạ độ GPX tương thích điện thoại &amp; đồng hồ GPS.
                </p>
              </div>

              {/* Guidebook Mockup */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-56 sm:w-64 aspect-[3/4] rounded-2xl bg-white shadow-2xl p-4 flex flex-col justify-between text-[#1c1c11] border border-[#c1ecd4]/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="space-y-1">
                    <div className="h-1.5 w-10 bg-[#a73918] rounded-full"></div>
                    <div className="font-display font-bold text-xs text-[#012d1d]">CẨM NANG THỰC ĐỊA 2025</div>
                    <div className="text-[10px] text-[#717973]">Di Sản Việt Expedition Lab</div>
                  </div>
                  <div className="w-full h-32 rounded-xl bg-[#f1eedb] overflow-hidden my-auto">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNbSr7EfRx1Ffh0A9mgZzDAenoMXHZSttapUPSfKzh1nsk8XTkL1N9XIP5wTXWxdF2NM0sliTSLNSMxg05Fi7vEkBy17HLp6ZLqxrNKv3zehtbzucmUif9QpGirDx2Qt9lQX_ZVQXLuL_PkblM4oAphOAr7yyFHB5nnMSEZ0RXHV99LNFFfYuZX5LwrJqlLlzOVXvFh6YMvlcpSCZXHvOqsNOu4DySeebiATYQd1XiOE3jZpFP6G_T" 
                      alt="Ảnh bìa cẩm nang"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#a73918]">
                    <span>PDF • GPX • KML</span>
                    <span>MIỄN PHÍ</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
