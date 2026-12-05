import React, { useState, useEffect } from 'react';
import { EVENTS } from '../data/mockData';
import { EventItem } from '../types';

interface EventsPageProps {
  onSelectStory: (id: string) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onSelectStory }) => {
  const [activeTab, setActiveTab] = useState<'events' | 'guides'>('events');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Countdown simulation
  const [countdown, setCountdown] = useState({ days: 14, hours: 8, minutes: 35, seconds: 40 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { ...prev, days: Math.max(0, prev.days - 1), hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Event registration modal
  const [registeringEvent, setRegisteringEvent] = useState<EventItem | null>(null);
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regTicketCount, setRegTicketCount] = useState(1);
  const [regSuccess, setRegSuccess] = useState(false);

  // Voucher subscription
  const [voucherName, setVoucherName] = useState('');
  const [voucherEmail, setVoucherEmail] = useState('');
  const [voucherCode, setVoucherCode] = useState<string | null>(null);

  const filteredEvents = EVENTS.filter(ev => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'trail' && ev.category === 'Trail Run') return true;
    if (selectedCategory === 'festival' && ev.category === 'Lễ Hội Văn Hóa') return true;
    if (selectedCategory === 'skills' && ev.category === 'Kỹ Năng') return true;
    return true;
  });

  const handleRegisterEvent = (e: React.FormEvent) => {
    e.preventDefault();
    setRegSuccess(true);
    setTimeout(() => {
      setRegSuccess(false);
      setRegisteringEvent(null);
      alert(`Đăng ký thành công sự kiện "${registeringEvent?.title}" cho ${regName} (${regTicketCount} vé). Thông tin thanh toán/xác nhận đã được gửi về số điện thoại ${regPhone}!`);
    }, 1000);
  };

  const handleVoucherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherEmail) return;
    const generated = `DISANVIET-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setVoucherCode(generated);
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. EDITORIAL HEADER & INTRO */}
      <section className="w-full max-w-[1440px] mx-auto px-margin pt-10 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f1eedb] text-[#414844] text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#a73918]"></span>
              <span className="uppercase tracking-wider font-semibold text-[#a73918]">
                Cập nhật thời gian thực • Mùa Thu - Đông 2025
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#012d1d] tracking-tight">
              Nhịp Đập Khám Phá, Lễ Hội &amp; Cẩm Nang Chuyên Sâu
            </h1>
            <p className="text-sm sm:text-base text-[#414844] max-w-2xl leading-relaxed">
              Nơi hội tụ thông tin về các cuộc thám hiểm ngoạn mục, lễ hội địa phương nguyên bản và tri thức thực chiến dành cho lữ khách phiêu lưu.
            </p>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#f7f4e1] border border-[#c1c8c2]/30 shadow-xs font-mono text-center">
            <div>
              <span className="font-display font-bold text-2xl text-[#012d1d] block">12+</span>
              <span className="text-[10px] text-[#717973] uppercase">Sự kiện mùa này</span>
            </div>
            <div className="w-px h-8 bg-[#c1c8c2]/50"></div>
            <div>
              <span className="font-display font-bold text-2xl text-[#a73918] block">98k</span>
              <span className="text-[10px] text-[#717973] uppercase">Độc giả dã ngoại</span>
            </div>
            <div className="w-px h-8 bg-[#c1c8c2]/50"></div>
            <div>
              <span className="font-display font-bold text-2xl text-[#3f6653] block">100%</span>
              <span className="text-[10px] text-[#717973] uppercase">Kinh nghiệm thực tế</span>
            </div>
          </div>
        </div>

        {/* Tab Switcher & Category Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#c1c8c2]/30 pb-4">
          <div className="inline-flex p-1 bg-[#ece9d6] rounded-xl text-xs font-semibold">
            <button
              onClick={() => setActiveTab('events')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'events'
                  ? 'bg-[#012d1d] text-white shadow-xs'
                  : 'text-[#414844] hover:text-[#012d1d]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              <span>Sự Kiện &amp; Lễ Hội Du Lịch</span>
              <span className="ml-1 px-1.5 py-0.2 bg-[#a73918] text-white rounded-full text-[10px]">7 mới</span>
            </button>
            <button
              onClick={() => setActiveTab('guides')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all cursor-pointer ${
                activeTab === 'guides'
                  ? 'bg-[#012d1d] text-white shadow-xs'
                  : 'text-[#414844] hover:text-[#012d1d]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
              <span>Cẩm Nang &amp; Ký Sự Thực Địa</span>
              <span className="ml-1 px-1.5 py-0.2 bg-[#f1eedb] text-[#012d1d] rounded-full text-[10px]">24 bài</span>
            </button>
          </div>

          {activeTab === 'events' && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 text-xs">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                  selectedCategory === 'all' ? 'bg-[#012d1d] text-white' : 'bg-[#f1eedb] text-[#414844] hover:bg-[#e6e3d0]'
                }`}
              >
                Tất cả
              </button>
              <button
                onClick={() => setSelectedCategory('trail')}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                  selectedCategory === 'trail' ? 'bg-[#012d1d] text-white' : 'bg-[#f1eedb] text-[#414844] hover:bg-[#e6e3d0]'
                }`}
              >
                Trekking &amp; Trail Run
              </button>
              <button
                onClick={() => setSelectedCategory('festival')}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                  selectedCategory === 'festival' ? 'bg-[#012d1d] text-white' : 'bg-[#f1eedb] text-[#414844] hover:bg-[#e6e3d0]'
                }`}
              >
                Lễ hội vùng cao
              </button>
              <button
                onClick={() => setSelectedCategory('skills')}
                className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer ${
                  selectedCategory === 'skills' ? 'bg-[#012d1d] text-white' : 'bg-[#f1eedb] text-[#414844] hover:bg-[#e6e3d0]'
                }`}
              >
                Kỹ năng sinh tồn
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2. TAB CONTENT: SỰ KIỆN */}
      {activeTab === 'events' ? (
        <section className="w-full max-w-[1440px] mx-auto px-margin pb-16 space-y-12">
          
          {/* Spotlight Hero Event: Lễ hội Tam Giác Mạch */}
          <div className="relative w-full rounded-3xl overflow-hidden bg-[#012d1d] text-white shadow-xl min-h-[440px] flex flex-col justify-between p-6 sm:p-10">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQhQYxWsZG64w3LoqE4fyGKDKIAwV63ugC_7Qp7btb1OgGk5ufcXRRMUkr4phYhaAo2mCXnXmFzobNhVrRlJGc1wGOd0snrw3B94IGm6FqZE-jkh9HZUEHOGlpJRakooy5Qc6pyrZd9TvGOIZTQB_hFcntF5jM7tbjop0-8vsU3vjR_j7M2lyyp1Rrmr2h9ZBrVFPWZjqOifIXzoLrDD_OEFurPc-D_hfdXtdLOKTFY95k2kOsHYg8" 
              alt="Lễ Hội Hoa Tam Giác Mạch Hà Giang"
              className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d] via-[#012d1d]/60 to-transparent"></div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#a73918] text-white">
                  Tiêu điểm tháng 10 - 11
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/20 backdrop-blur-md text-white flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">location_on</span>
                  Đồng Văn • Mèo Vạc, Hà Giang
                </span>
              </div>

              {/* Countdown Timer Widget */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 backdrop-blur-md font-mono text-xs text-white">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd1]">timer</span>
                <span>Đếm ngược khai mạc:</span>
                <div className="flex items-center gap-1 font-bold text-[#ffdbd1]">
                  <span className="px-1.5 py-0.5 rounded bg-black/40">{countdown.days}d</span>
                  <span>:</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40">{countdown.hours}h</span>
                  <span>:</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40">{countdown.minutes}m</span>
                  <span>:</span>
                  <span className="px-1.5 py-0.5 rounded bg-black/40">{countdown.seconds}s</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 max-w-3xl space-y-3 mt-12">
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
                Lễ Hội Hoa Tam Giác Mạch Hà Giang Lần Thứ X
              </h2>
              <p className="text-xs sm:text-sm text-[#86af99] leading-relaxed line-clamp-3">
                Hành trình chiêm ngưỡng sắc tím hồng thắp sáng miệt đá tai mèo Đồng Văn. Trải nghiệm nghi thức rước nguồn nước cổ truyền, đêm hội nhạc khèn Mông và cung đường dù lượn trên đèo Mã Pí Lèng.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setRegisteringEvent(EVENTS[0])}
                  className="px-6 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">confirmation_number</span>
                  <span>Đăng Ký Tham Gia Ngay</span>
                </button>
                <div className="flex items-center gap-2 text-xs text-[#86af99] font-mono">
                  <span>Đã có 1.840 người đăng ký</span>
                  <span>•</span>
                  <span className="text-[#ffdbd1] font-bold">Còn 85 suất cắm trại cao nguyên</span>
                </div>
              </div>
            </div>
          </div>

          {/* Events Grid */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-[#a73918]"></span>
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#012d1d]">
                Lịch Sự Kiện Thám Hiểm Sắp Tới
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map(ev => (
                <article 
                  key={ev.id}
                  className="flex flex-col rounded-2xl overflow-hidden bg-white border border-[#c1c8c2]/30 shadow-xs hover:shadow-xl transition-all duration-300 group justify-between"
                >
                  <div>
                    <div className="relative h-52 w-full overflow-hidden bg-[#012d1d]">
                      <img 
                        src={ev.image} 
                        alt={ev.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#012d1d] text-white">
                        {ev.category}
                      </div>
                      <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-white/90 text-[#a73918] backdrop-blur-xs">
                        {ev.badge}
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#717973]">
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px] text-[#a73918]">event</span>
                          {ev.date}
                        </span>
                        <span>•</span>
                        <span className="truncate">{ev.location}</span>
                      </div>

                      <h4 className="font-display font-bold text-base text-[#012d1d] group-hover:text-[#a73918] transition-colors leading-snug">
                        {ev.title}
                      </h4>

                      <p className="text-xs text-[#414844] line-clamp-2 leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-[#c1c8c2]/20 flex items-center justify-between mt-2">
                    <div>
                      <span className="text-[10px] text-[#717973] uppercase font-mono block">Phí tham dự</span>
                      <span className="font-display font-bold text-sm text-[#012d1d]">{ev.priceText}</span>
                    </div>
                    <button
                      onClick={() => setRegisteringEvent(ev)}
                      className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Đăng ký tham gia
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </section>
      ) : (
        /* 3. TAB CONTENT: CẨM NANG & TIN TỨC CHUYÊN SÂU */
        <section className="w-full max-w-[1440px] mx-auto px-margin pb-16 space-y-12">
          
          {/* Master Editorial Guide */}
          <div className="w-full rounded-3xl overflow-hidden bg-white border border-[#c1c8c2]/30 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-0">
            <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[440px] bg-[#012d1d]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrr34IxMvjm9xImT8tSV3_24-hRCGQrw2A1nqoLGekUF4H945ETXJ-2Vt_pN8XZQBVbd6rMbe4YHwuRQ5_lZRflOQAxkctF6YELSi526iolTcAVgrzGIJkU3w46YRZWONaR8EthKOLg0ZLUnFb1xp7WQfXmdThS91ZssAUEIMPzoWkpGRdcBR9K5V8btQ5KTMO6P_XB0t7-C6C1zpg4eX-v5b20jUDjI7vuomYWCIVpshPdxbJ2kX8" 
                alt="Nhà thám hiểm và cẩm nang sinh tồn"
                className="w-full h-full object-cover" 
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#012d1d] text-white text-xs font-mono font-bold rounded-full">
                Bài Viết Nổi Bật Tuần Này
              </span>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#f7f4e1] space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#717973]">
                  <span className="px-2 py-0.5 rounded bg-[#ece9d6] text-[#012d1d] font-bold">Kỹ Năng Sinh Tồn</span>
                  <span>•</span>
                  <span>8 phút đọc</span>
                </div>

                <h3 
                  onClick={() => onSelectStory('co-do-hue-tram-mac')}
                  className="font-display font-bold text-xl sm:text-2xl text-[#012d1d] hover:text-[#a73918] transition-colors cursor-pointer leading-snug"
                >
                  Cẩm Nang Sinh Tồn Trong Rừng Sâu: 7 Quy Tắc Bất Di Bất Dịch Của Nhà Thám Hiểm
                </h3>

                <p className="text-xs text-[#414844] leading-relaxed">
                  Trước sự trù phú và đôi khi khốc liệt của đại ngàn Đông Dương, may mắn chỉ đến với người chuẩn bị kỹ. Đúc kết từ 12 năm dẫn đường băng rừng Phong Nha - Kẻ Bàng, đây là 7 nguyên tắc giữ mạng sống bạn tuyệt đối không được quên.
                </p>

                <div className="space-y-1.5 pt-2 text-xs text-[#1c1c11]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#a73918]">check_circle</span>
                    <span>Quy tắc 3: 3 phút thiếu oxy, 3 ngày thiếu nước, 3 tuần thiếu ăn</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#a73918]">check_circle</span>
                    <span>Kỹ thuật đánh dấu đường đi để không rơi vào vòng lặp tử thần</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#c1c8c2]/30 flex items-center justify-between">
                <div>
                  <span className="font-display font-bold text-xs text-[#012d1d] block">Lê Quang Minh</span>
                  <span className="text-[10px] text-[#717973]">Chuyên gia địa chất &amp; Cứu hộ Vườn Quốc Gia</span>
                </div>
                <button
                  onClick={() => onSelectStory('co-do-hue-tram-mac')}
                  className="p-2 rounded-xl bg-[#012d1d] text-white hover:bg-[#1b4332] transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3 Editorial Guides */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs hover:shadow-lg transition-all space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-44 rounded-xl overflow-hidden bg-[#f1eedb]">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCey7UAaG2aAshS9joL6UJkrId_dB2onTVB7EoYlPy_qW-YdtSIwcBAMXMFk2PDOf8duPNo2j1D-VDue0edzADKz3poZqM9NjiWZQjvjriJksC011i6x7ZLUVjaOW8fDEN66sDgLlUuyU0ftnmwkdoOd_XoAUfXsDGTaIP3iadRh6zbCSnZRJ023P4c7PaWWyssMZFbmPPHcl2dySCg3mJv4Xr14r-_R_w-hjg97NpjiC96hpbENIYJ"
                    alt="Fansipan săn mây"
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#a73918] uppercase font-bold">Cung Trạm Tôn • 6 phút đọc</span>
                  <h4 className="font-display font-bold text-sm text-[#012d1d] mt-1 leading-snug">
                    Kinh Nghiệm Săn Mây Đỉnh Fansipan Từ A-Z: Thời Điểm Vàng &amp; Điểm Đón Gió
                  </h4>
                  <p className="text-xs text-[#717973] mt-1 line-clamp-2">
                    Cách đọc biểu đồ áp suất khí quyển, chọn khung giờ leo đêm để bắt trọn biển mây cuồn cuộn trên nóc nhà Đông Dương.
                  </p>
                </div>
              </div>
              <button onClick={() => onSelectStory('co-do-hue-tram-mac')} className="text-xs font-bold text-[#012d1d] hover:text-[#a73918] text-left">
                Đọc tiếp →
              </button>
            </article>

            <article className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs hover:shadow-lg transition-all space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-44 rounded-xl overflow-hidden bg-[#f1eedb]">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkskHf3HV_wsEQ1xVdJE6GZB7gYHs8oGnabXT2eTcZ8XqJJYCc_Fd5lvmxofq3oronUU0grOV4Kl--Sq28jeDV4wu_LBWxq4LjVEhtB2rSD2DVNHNx2hEwYkF_Qn7BIdj_C3keHfxcAgHxLABTZTLbkrH6QMfISBo7PLlRpPNjXln9ukQpsz-XDRHpC0-gkhFugMKqRCwx-iU3G_u7QdqU0bDsQiu5dzZEmiV-WOhfIiXhIB4x9S4z"
                    alt="Top 5 cung trekking mùa thu"
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#a73918] uppercase font-bold">Bản Đồ Cung Đường • 10 phút đọc</span>
                  <h4 className="font-display font-bold text-sm text-[#012d1d] mt-1 leading-snug">
                    Top 5 Cung Đường Trekking Đẹp Nghẹt Thở Mùa Thu Miền Bắc
                  </h4>
                  <p className="text-xs text-[#717973] mt-1 line-clamp-2">
                    Từ sống lưng khủng long Tà Xùa, biển phong hương rừng Lùng Cúng đến rừng rêu ma mị Pu Ta Leng.
                  </p>
                </div>
              </div>
              <button onClick={() => onSelectStory('co-do-hue-tram-mac')} className="text-xs font-bold text-[#012d1d] hover:text-[#a73918] text-left">
                Đọc tiếp →
              </button>
            </article>

            <article className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs hover:shadow-lg transition-all space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="h-44 rounded-xl overflow-hidden bg-[#f1eedb]">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0txgnml-mFlfYhuvsGYFKTLcpgo6AAPbu1da9GDoLQQYYDJYw9RaOVE4ntwa9ZN5bFGfxlzyI9zpqmIZrkrAN2iYkTRs6tZ4cy2Oqp0K14dLVHOFRm_BWgfoX4-43eet58acON7ooKpuWhPbha4-If4qPFQ2p0gd5K4HFLBZAcvdFUbccyDVKb642DQwSJXenKOTn45zAlv5rDA5P7BQp0LxRsUitV_ASZNRjvTUqp_8FOid6P2rF"
                    alt="Chọn balo leo núi"
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#a73918] uppercase font-bold">Cẩm Nang Đồ Nghề • 5 phút đọc</span>
                  <h4 className="font-display font-bold text-sm text-[#012d1d] mt-1 leading-snug">
                    Cách Chọn Balo Leo Núi Bảo Vệ Cột Sống Cho Hành Trình Dài Ngày
                  </h4>
                  <p className="text-xs text-[#717973] mt-1 line-clamp-2">
                    Hướng dẫn đo chiều dài sống lưng (Torso), điều chỉnh đai hông phân tải 80% trọng lượng xuống xương chậu.
                  </p>
                </div>
              </div>
              <button onClick={() => onSelectStory('co-do-hue-tram-mac')} className="text-xs font-bold text-[#012d1d] hover:text-[#a73918] text-left">
                Đọc tiếp →
              </button>
            </article>
          </div>

        </section>
      )}

      {/* 4. EXCLUSIVE MEMBERSHIP 500K VOUCHER SIGNUP */}
      <section className="w-full bg-[#012d1d] text-white py-16 px-margin">
        <div className="max-w-[1440px] mx-auto rounded-3xl bg-[#1b4332] p-8 sm:p-12 border border-[#c1ecd4]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <span className="px-3 py-1 bg-[#a73918] text-white text-xs font-mono font-bold rounded-full uppercase tracking-wider">
              Đặc Quyền Thành Viên Di Sản Việt
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Nhận Tin Báo Lễ Hội Sớm &amp; Voucher Ưu Đãi Tour Độc Quyền
            </h3>
            <p className="text-xs sm:text-sm text-[#86af99] leading-relaxed max-w-xl">
              Đừng bỏ lỡ thời khắc hoa nở rộ hay cổng đăng ký marathon mở suất Early Bird. Đăng ký để nhận voucher giảm <strong className="text-[#ffdbd1]">500.000 VNĐ</strong> cho chuyến thám hiểm tiếp theo của bạn.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#c1ecd4]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd1]">mark_email_read</span>
                <span>Cập nhật mùa hoa nở &amp; tuyết Sa Pa</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd1]">redeem</span>
                <span>Mã giảm giá tour thám hiểm 10-15%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd1]">download</span>
                <span>Tải bộ toạ độ GPX độc quyền</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-[#ffdbd1]">verified_user</span>
                <span>Không spam • Hủy đăng ký bất cứ lúc nào</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-xl text-[#1c1c11] space-y-4">
            <div>
              <h4 className="font-display font-bold text-base text-[#012d1d]">
                Đăng Ký Nhận Bản Tin Viễn Du
              </h4>
              <p className="text-xs text-[#717973]">
                Nhập thông tin bên dưới để kích hoạt tài khoản nhận ưu đãi 500k.
              </p>
            </div>

            <form onSubmit={handleVoucherSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#1c1c11] mb-1">Họ và tên của bạn</label>
                <input 
                  type="text"
                  required
                  value={voucherName}
                  onChange={(e) => setVoucherName(e.target.value)}
                  placeholder="Ví dụ: Hoàng Tuấn Kiệt"
                  className="w-full px-3 py-2.5 bg-[#f7f4e1] rounded-xl border border-[#c1c8c2]/30 focus:outline-none focus:bg-white text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#1c1c11] mb-1">Địa chỉ Email</label>
                <input 
                  type="email"
                  required
                  value={voucherEmail}
                  onChange={(e) => setVoucherEmail(e.target.value)}
                  placeholder="tenban@email.com"
                  className="w-full px-3 py-2.5 bg-[#f7f4e1] rounded-xl border border-[#c1c8c2]/30 focus:outline-none focus:bg-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">bolt</span>
                <span>Kích Hoạt Nhận Bản Tin &amp; Voucher</span>
              </button>
            </form>

            {voucherCode && (
              <div className="p-3.5 bg-[#c1ecd4]/40 border border-[#1b4332]/30 rounded-xl text-center space-y-1 animate-fadeIn">
                <span className="text-[11px] text-[#012d1d] font-bold block">
                  Chúc mừng {voucherName}! Mã voucher của bạn:
                </span>
                <span className="font-mono font-bold text-base text-[#a73918] bg-white px-3 py-1 rounded inline-block">
                  {voucherCode}
                </span>
                <span className="text-[10px] text-[#717973] block mt-1">
                  Được giảm 500.000đ khi đặt bất kỳ tour thám hiểm nào trong năm 2025.
                </span>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Event Register Modal */}
      {registeringEvent && (
        <div className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#fdfae7] rounded-2xl shadow-2xl border border-[#c1c8c2]/50 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-[#c1c8c2]/30 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#a73918]">confirmation_number</span>
                <h3 className="font-display font-bold text-sm text-[#012d1d]">
                  Đăng Ký Tham Gia Sự Kiện
                </h3>
              </div>
              <button onClick={() => setRegisteringEvent(null)} className="text-[#717973] hover:text-[#1c1c11]">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={handleRegisterEvent} className="p-5 space-y-3.5 text-xs">
              <div className="p-3 bg-white rounded-xl border border-[#c1c8c2]/30 space-y-1">
                <span className="text-[10px] font-mono text-[#a73918] font-bold uppercase block">{registeringEvent.category}</span>
                <span className="font-display font-bold text-sm text-[#012d1d] block">{registeringEvent.title}</span>
                <span className="text-[11px] text-[#717973] block">{registeringEvent.location} • {registeringEvent.date}</span>
              </div>

              <div>
                <label className="block font-semibold text-[#1c1c11] mb-1">Họ và Tên Người Tham Gia</label>
                <input 
                  type="text" 
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Ví dụ: Lê Mai Anh"
                  className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-[#1c1c11] mb-1">Số Điện Thoại</label>
                  <input 
                    type="tel" 
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="0912..."
                    className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1c1c11] mb-1">Số Lượng Vé</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="10"
                    required
                    value={regTicketCount}
                    onChange={(e) => setRegTicketCount(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                  />
                </div>
              </div>

              <div className="p-3 bg-[#f1eedb] rounded-xl flex items-center justify-between">
                <span className="text-[#717973]">Giá niêm yết:</span>
                <strong className="text-[#a73918] font-bold">{registeringEvent.priceText}</strong>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setRegisteringEvent(null)}
                  className="px-3 py-2 text-[#717973] hover:text-[#1c1c11] text-xs font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button 
                  type="submit" 
                  disabled={regSuccess}
                  className="px-5 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer disabled:opacity-75"
                >
                  {regSuccess ? 'Đang gửi...' : 'Xác Nhận Đăng Ký'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
