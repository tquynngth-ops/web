import React, { useState } from 'react';
import { PRESET_ITINERARY_DAYS, INITIAL_GEAR_LIST } from '../data/mockData';
import { ItineraryDay, GearItem } from '../types';

export const PlannerPage: React.FC = () => {
  const [selectedRoute, setSelectedRoute] = useState<'tay-bac' | 'dong-bac' | 'mien-trung'>('tay-bac');
  const [days, setDays] = useState<ItineraryDay[]>(PRESET_ITINERARY_DAYS);
  const [gearList, setGearList] = useState<GearItem[]>(INITIAL_GEAR_LIST);
  const [copiedLink, setCopiedLink] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Toggle gear checklist
  const toggleGear = (id: string) => {
    setGearList(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const checkedCount = gearList.filter(g => g.checked).length;
  const progressPercent = Math.round((checkedCount / gearList.length) * 100);

  // Add new day
  const handleAddNewDay = () => {
    const nextDayNum = days.length + 1;
    const newDay: ItineraryDay = {
      id: `day-${nextDayNum}`,
      dayNumber: nextDayNum,
      title: `Chặng Khám Phá Ngày ${nextDayNum}`,
      route: 'Địa điểm xuất phát → Điểm đến thực địa',
      distance: '85 km (~2h30m)',
      summary: 'Khảo sát thảm thực vật địa phương, dừng chân tại bản làng và cắm trại ngoài trời.',
      activities: [
        { time: '08:30', title: 'Khởi hành chặng mới', type: 'trek' },
        { time: '12:00', title: 'Ăn trưa dã ngoại ven suối', type: 'cultural' },
        { time: '17:00', title: 'Hạ trại tại điểm tập kết an toàn', type: 'stay' }
      ],
      meals: '2 Bữa dã ngoại',
      accommodation: 'Lều cắm trại'
    };
    setDays([...days, newDay]);
  };

  // Add activity to a day
  const handleAddActivity = (dayId: string) => {
    const actTitle = prompt('Nhập hoạt động dừng chân mới:');
    if (!actTitle) return;
    setDays(prev => prev.map(d => {
      if (d.id === dayId) {
        return {
          ...d,
          activities: [
            ...d.activities,
            { time: '14:00', title: actTitle, type: 'photo' }
          ]
        };
      }
      return d;
    }));
  };

  const handleExportPdf = () => {
    setExportingPdf(true);
    setTimeout(() => {
      setExportingPdf(false);
      window.print();
    }, 1000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. TOP COMMAND & NARRATIVE STRIP */}
      <section className="w-full bg-[#ece9d6] py-10 px-margin border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-[#a73918] font-mono text-xs uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-[18px]">explore</span>
                <span>Hệ Thống Thiết Kế Viễn Du • Phiên Bản 3.4</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#012d1d] tracking-tight">
                Hồ Sơ Chuyến Đi: {selectedRoute === 'tay-bac' ? 'Vòng Cung Tây Bắc' : selectedRoute === 'dong-bac' ? 'Đông Bắc Hùng Vĩ - Bản Giốc' : 'Con Đường Di Sản Miền Trung'}
              </h1>
              <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
                Lập kế hoạch cá nhân hoá theo nguyên tắc Không Để Lại Dấu Vết (LNT). Tối ưu hóa điểm đến, chuẩn bị trang thiết bị chuyên sâu và đồng bộ ngân sách hành trình.
              </p>

              {/* Route Presets Switcher */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
                <span className="font-mono text-[11px] text-[#717973] uppercase font-bold mr-1">Tuyến gợi ý:</span>
                <button
                  onClick={() => setSelectedRoute('tay-bac')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    selectedRoute === 'tay-bac'
                      ? 'bg-[#012d1d] text-white shadow-xs font-bold'
                      : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
                  }`}
                >
                  Vòng Cung Tây Bắc (4N3Đ)
                </button>
                <button
                  onClick={() => setSelectedRoute('dong-bac')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    selectedRoute === 'dong-bac'
                      ? 'bg-[#012d1d] text-white shadow-xs font-bold'
                      : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
                  }`}
                >
                  Đông Bắc Hùng Vĩ - Bản Giốc (5N4Đ)
                </button>
                <button
                  onClick={() => setSelectedRoute('mien-trung')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    selectedRoute === 'mien-trung'
                      ? 'bg-[#012d1d] text-white shadow-xs font-bold'
                      : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
                  }`}
                >
                  Con Đường Di Sản Miền Trung (4N3Đ)
                </button>
              </div>
            </div>

            {/* Metrics & Save Button */}
            <div className="flex flex-wrap items-center gap-3 bg-white p-3 rounded-2xl border border-[#c1c8c2]/30 shadow-xs">
              <div className="px-3 py-1.5 rounded-xl bg-[#f7f4e1] flex flex-col font-mono">
                <span className="text-[10px] text-[#717973] uppercase">Thời Lượng</span>
                <span className="font-display font-bold text-sm text-[#012d1d]">{days.length} Ngày {days.length - 1} Đêm</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[#f7f4e1] flex flex-col font-mono">
                <span className="text-[10px] text-[#717973] uppercase">Độ Khó</span>
                <span className="font-display font-bold text-sm text-[#a73918]">Cấp 3 • Vừa Phải</span>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[#f7f4e1] flex flex-col font-mono">
                <span className="text-[10px] text-[#717973] uppercase">Tổng Quãng Đường</span>
                <span className="font-display font-bold text-sm text-[#012d1d]">720 km</span>
              </div>
              <button
                onClick={() => {
                  setIsSaved(!isSaved);
                  alert(isSaved ? 'Đã bỏ lưu lịch trình.' : 'Đã lưu kế hoạch chuyến đi vào hồ sơ cá nhân!');
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isSaved ? 'bg-[#a73918] text-white' : 'bg-[#012d1d] hover:bg-[#1b4332] text-white shadow-xs'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isSaved ? 'bookmark_added' : 'bookmark'}
                </span>
                <span>{isSaved ? 'Đã Lưu Hồ Sơ' : 'Lưu Chuyến Đi'}</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MAIN DUAL-GRID ARCHITECTURE */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Itinerary Builder (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#012d1d] text-white flex items-center justify-center font-display font-bold text-sm">
                  01
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg sm:text-xl text-[#012d1d]">
                    Lịch Trình Chi Tiết
                  </h2>
                  <p className="text-xs text-[#717973]">
                    Lộ trình từng ngày và các chặng dừng chân tùy biến
                  </p>
                </div>
              </div>
            </div>

            {/* Elevation Profile Visual (SVG Curve) */}
            <div className="w-full rounded-2xl bg-white p-5 border border-[#c1c8c2]/30 shadow-xs space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-1.5 text-[#012d1d] font-bold">
                  <span className="material-symbols-outlined text-[18px] text-[#a73918]">altitude</span>
                  <span>HỒ SƠ TRẮC DIỆN CAO ĐỘ HÀNH TRÌNH</span>
                </div>
                <span className="text-[#a73918] font-bold">Đỉnh cực đại: 2.865m (Tà Xùa)</span>
              </div>

              {/* Responsive SVG altitude track */}
              <div className="h-24 w-full pt-2">
                <svg className="w-full h-full text-[#012d1d]" fill="none" preserveAspectRatio="none" viewBox="0 0 700 80">
                  <path d="M0,70 Q70,66 140,46 T280,14 T420,32 T560,40 T700,68" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
                  <path d="M0,70 Q70,66 140,46 T280,14 T420,32 T560,40 T700,68 L700,80 L0,80 Z" fill="currentColor" fillOpacity="0.08" />
                  <circle cx="140" cy="46" fill="#a73918" r="4" />
                  <circle cx="280" cy="14" fill="#a73918" r="5" />
                  <circle cx="420" cy="32" fill="#a73918" r="4" />
                  <circle cx="560" cy="40" fill="#a73918" r="4" />
                </svg>
              </div>

              <div className="grid grid-cols-5 text-center text-[10px] font-mono text-[#717973] border-t border-[#c1c8c2]/20 pt-2">
                <span>Hà Nội (20m)</span>
                <span>Mai Châu (250m)</span>
                <span className="text-[#a73918] font-bold">Tà Xùa (2.865m)</span>
                <span>Mường Lò (320m)</span>
                <span>Bắc Hà (950m)</span>
              </div>
            </div>

            {/* Days Stack */}
            <div className="space-y-4">
              {days.map((day) => (
                <div 
                  key={day.id}
                  className="bg-white rounded-2xl p-5 border border-[#c1c8c2]/30 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#012d1d] text-white rounded-md text-[11px] font-mono font-bold uppercase">
                        Ngày 0{day.dayNumber}
                      </span>
                      <h3 className="font-display font-bold text-base text-[#012d1d]">
                        {day.title}
                      </h3>
                    </div>
                    <span className="text-[11px] text-[#717973] font-mono shrink-0">
                      {day.distance}
                    </span>
                  </div>

                  <p className="text-xs text-[#414844] leading-relaxed mb-3">
                    {day.summary}
                  </p>

                  {/* Photo if present */}
                  {day.image && (
                    <div className="relative w-full h-40 rounded-xl overflow-hidden mb-3">
                      <img 
                        src={day.image} 
                        alt={day.title}
                        className="w-full h-full object-cover" 
                      />
                      {day.imageCaption && (
                        <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-xs px-3 py-1 rounded text-white text-[11px]">
                          {day.imageCaption}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Sub-activities */}
                  <div className="space-y-1.5 bg-[#f7f4e1] p-3 rounded-xl mb-3 text-xs">
                    {day.activities.map((act, aIdx) => (
                      <div key={aIdx} className="flex items-center justify-between text-[#1c1c11]">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[16px] text-[#012d1d]">
                            {act.type === 'bike' ? 'directions_bike' : act.type === 'stay' ? 'cottage' : act.type === 'warning' ? 'warning' : 'photo_camera'}
                          </span>
                          <span>{act.title}</span>
                        </div>
                        <span className="font-mono text-[#717973] text-[11px]">{act.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#c1c8c2]/20 text-xs">
                    <div className="flex items-center gap-3 text-[#717973]">
                      <span>{day.meals}</span>
                      <span>•</span>
                      <span>{day.accommodation}</span>
                    </div>
                    <button
                      onClick={() => handleAddActivity(day.id)}
                      className="text-[#a73918] font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]">add_circle</span>
                      <span>Thêm hoạt động</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Next Day Action */}
            <button
              onClick={handleAddNewDay}
              className="w-full py-3 rounded-xl bg-white hover:bg-[#f1eedb] border border-dashed border-[#012d1d]/40 text-[#012d1d] font-display font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>Thêm Ngày Tiếp Theo Vào Lịch Trình</span>
            </button>

          </div>

          {/* Right Column: Gear Checklist & Budget (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* MODULE 2: Packing Checklist */}
            <div className="bg-white rounded-2xl p-5 border border-[#c1c8c2]/30 shadow-xs space-y-5">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#a73918] text-white flex items-center justify-center font-display font-bold text-sm">
                    02
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base sm:text-lg text-[#012d1d]">
                      Danh Mục Trang Bị
                    </h2>
                    <p className="text-xs text-[#717973]">
                      Kiểm tra vật dụng trước khi lên đường
                    </p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="p-3 bg-[#f7f4e1] rounded-xl space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#012d1d]">Tiến Độ Chuẩn Bị</span>
                  <span className="font-bold text-[#a73918]">{checkedCount} / {gearList.length} món ({progressPercent}%)</span>
                </div>
                <div className="w-full h-2 bg-[#e6e3d0] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#a73918] transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Checklist by Category */}
              <div className="space-y-4">
                {(['Trang Phục Dã Ngoại', 'Thiết Bị Sinh Tồn & Trại', 'Y Tế & Sơ Cứu', 'Điện Tử & Chống Nước'] as const).map((cat, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#012d1d] font-bold block">
                      {idx + 1}. {cat}
                    </span>
                    <div className="space-y-1 pl-1">
                      {gearList.filter(g => g.category === cat).map(item => (
                        <label 
                          key={item.id}
                          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#f7f4e1] cursor-pointer text-xs transition-colors"
                        >
                          <input 
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggleGear(item.id)}
                            className="w-4 h-4 accent-[#012d1d] rounded"
                          />
                          <span className={item.checked ? 'line-through text-[#717973]' : 'text-[#1c1c11]'}>
                            {item.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Gear Rental Card */}
              <div className="p-4 rounded-xl bg-[#012d1d] text-white space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-xs text-[#c1ecd4]">Dịch Vụ Thuê Đồ Di Sản Việt</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#1b4332] text-[10px] text-[#c1ecd4]">Tiết kiệm 65%</span>
                </div>
                <p className="text-[11px] text-[#86af99] leading-relaxed">
                  Bạn chưa có lều chịu gió tuyết hay gậy trek carbon? Nhận thiết bị trực tiếp tại điểm tập kết Hà Nội hoặc Sa Pa.
                </p>
                <button 
                  onClick={() => alert('Đã gửi yêu cầu thuê trọn bộ trang bị dã ngoại!')}
                  className="w-full py-2 bg-[#a73918] hover:bg-[#862201] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Thuê Bộ Trang Bị Tà Xùa (450.000₫/chuyến)
                </button>
              </div>

            </div>

            {/* MODULE 3: Cost Breakdown */}
            <div className="bg-white rounded-2xl p-5 border border-[#c1c8c2]/30 shadow-xs space-y-5">
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#1b4332] text-white flex items-center justify-center font-display font-bold text-sm">
                  03
                </div>
                <div>
                  <h2 className="font-display font-bold text-base sm:text-lg text-[#012d1d]">
                    Dự Toán Chi Phí
                  </h2>
                  <p className="text-xs text-[#717973]">
                    Báo giá minh bạch cho 01 thành viên
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#c1c8c2]/20">
                  <span className="text-[#414844]">Phương tiện di chuyển &amp; nhiên liệu</span>
                  <span className="font-mono font-bold text-[#012d1d]">1.850.000 ₫</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#c1c8c2]/20">
                  <span className="text-[#414844]">Lưu trú (Homestay/Ecolodge + Lều trại)</span>
                  <span className="font-mono font-bold text-[#012d1d]">1.650.000 ₫</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#c1c8c2]/20">
                  <span className="text-[#414844]">Ẩm thực vùng cao (12 bữa đặc sản)</span>
                  <span className="font-mono font-bold text-[#012d1d]">1.400.000 ₫</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#c1c8c2]/20">
                  <span className="text-[#414844]">Hướng dẫn viên bản địa &amp; Giấy phép kiểm lâm</span>
                  <span className="font-mono font-bold text-[#012d1d]">750.000 ₫</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#c1c8c2]/20">
                  <span className="text-[#414844]">Đóng góp Quỹ Bảo Tồn Di Sản &amp; Rừng LNT</span>
                  <span className="font-mono font-bold text-[#012d1d]">200.000 ₫</span>
                </div>

                <div className="p-3 bg-[#ece9d6] rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#717973] uppercase font-mono block">Ước Tính Tổng Chi Phí</span>
                    <span className="font-display font-bold text-lg text-[#012d1d]">5.850.000 ₫</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-[#a73918] font-bold block">Đã gồm Bảo hiểm 2 tỷ</span>
                    <span className="text-[10px] text-[#717973] font-mono">Tương đương ~240 USD</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleExportPdf}
                  disabled={exportingPdf}
                  className="w-full py-2.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-75"
                >
                  <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
                  <span>{exportingPdf ? 'Đang chuẩn bị file in/PDF...' : 'Tải Lịch Trình PDF (Có Bản Đồ Offline)'}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleShare}
                    className="py-2 px-3 bg-[#f1eedb] hover:bg-[#e6e3d0] text-[#012d1d] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">share</span>
                    <span>{copiedLink ? 'Đã sao chép link!' : 'Chia sẻ bạn bè'}</span>
                  </button>
                  <button
                    onClick={() => alert('Đã tạo liên kết iCal / Google Calendar cho toàn bộ 4 ngày hành trình!')}
                    className="py-2 px-3 bg-[#f1eedb] hover:bg-[#e6e3d0] text-[#012d1d] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">event</span>
                    <span>Đồng bộ Lịch</span>
                  </button>
                </div>
              </div>

              <div className="text-[11px] text-[#717973] font-mono flex items-center gap-1.5 pt-1">
                <span className="material-symbols-outlined text-[16px] text-[#3f6653]">wifi_off</span>
                <span>Bản đồ GPX và dữ liệu cứu trợ đã sẵn sàng lưu cache ngoại tuyến.</span>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
