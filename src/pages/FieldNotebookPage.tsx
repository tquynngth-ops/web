import React, { useState } from 'react';
import { DESTINATIONS, RANGER_STATIONS } from '../data/mockData';
import { RangerStation } from '../types';

interface FieldNotebookPageProps {
  onSelectDestination: (id: string) => void;
}

export const FieldNotebookPage: React.FC<FieldNotebookPageProps> = ({
  onSelectDestination
}) => {
  const [filterType, setFilterType] = useState<'all' | 'unesco' | 'steep' | 'ocean'>('all');
  const [selectedStation, setSelectedStation] = useState<RangerStation | null>(null);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reporterName, setReporterName] = useState('');
  const [departureTime, setDepartureTime] = useState('06:30');
  const [trailName, setTrailName] = useState('Cung Trạm Tôn - Fansipan');
  const [memberCount, setMemberCount] = useState(4);
  const [reportedSuccess, setReportedSuccess] = useState(false);

  const filteredDestinations = DESTINATIONS.filter(d => {
    if (filterType === 'unesco') return d.conservationStatus.includes('UNESCO');
    if (filterType === 'steep') return d.difficultyLevel >= 3 && d.category === 'mountain';
    if (filterType === 'ocean') return d.category === 'ocean';
    return true;
  });

  const handleReportDeparture = (e: React.FormEvent) => {
    e.preventDefault();
    setReportedSuccess(true);
    setTimeout(() => {
      setReportedSuccess(false);
      setReportModalOpen(false);
      alert(`Đã báo danh xuất phát thành công với ${selectedStation?.name}! Lực lượng kiểm lâm đã ghi nhận lịch trình xuất phát lúc ${departureTime} của đoàn ${reporterName} (${memberCount} người). Tần số VHF trực: ${selectedStation?.vhfChannel || 'Kênh 16'}. Chúc đoàn an toàn!`);
    }, 1200);
  };

  const handleDownloadGpx = (destName: string, coords: string) => {
    const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="CamNangDuLichDiSanViet">
  <metadata>
    <name>${destName} - GPS Waypoint</name>
    <desc>Toa do thuc dia WGS84 Cam Nang Du Lich Di San Viet</desc>
  </metadata>
  <wpt lat="${coords.split(',')[0]}" lon="${coords.split(',')[1]}">
    <name>${destName}</name>
    <sym>Summit</sym>
  </wpt>
</gpx>`;
    const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${destName.replace(/\s+/g, '_')}_Coordinates.gpx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. LIVE EXPEDITION STATUS BANNER (FIELD TELEMETRY BAR) */}
      <section className="w-full bg-[#012d1d] text-white border-b border-[#1b4332] px-margin py-2.5">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold uppercase tracking-wide text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              Live Field Telemetry
            </span>
            <span className="hidden sm:inline text-[#717973]">|</span>
            <span className="text-[#a5d0b9] flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-[#c1ecd4]">wb_sunny</span>
              Vùng cao Tây Bắc: 16°C • Độ ẩm 72% • Tầm nhìn &gt;12km
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#a5d0b9]">
            <span className="hidden md:flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px] text-[#ffdbd1]">waves</span>
              Biển Nam Trung Bộ: Gió cấp 3 • Sóng 0.6m (Lặn an toàn)
            </span>
            <span className="hidden lg:flex items-center gap-1 text-emerald-300">
              <span className="material-symbols-outlined text-[15px]">verified</span>
              Giấy phép Rừng đặc dụng: Mở 100% cổng khai thác
            </span>
            <span className="text-[10px] bg-[#1b4332] px-2 py-0.5 rounded text-[#c1ecd4]">
              Cập nhật 15 phút trước
            </span>
          </div>
        </div>
      </section>

      {/* 2. HERO & TELEMETRY SUMMARY HEADER */}
      <section className="relative w-full bg-[#f7f4e1] py-12 px-margin border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#012d1d]/10 text-[#012d1d] font-mono text-xs font-semibold rounded uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">data_exploration</span>
                <span>Bản Đồ Thám Hiểm Thực Địa &amp; Bảng Dữ Liệu Thông Minh</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#012d1d] tracking-tight leading-tight">
                Expedition Field Guide &amp; Smart Discovery
              </h1>
              <p className="text-sm sm:text-base text-[#414844] max-w-2xl leading-relaxed">
                Hệ thống dữ liệu viễn du chuyên sâu dành cho nhà nghiên cứu, trekker và nhà thám hiểm: thông số độ dốc địa hình, cấp sóng, chuẩn giấy phép và tọa độ GPS chuẩn xác WGS84.
              </p>
            </div>

            {/* Pods */}
            <div className="grid grid-cols-3 gap-2 bg-white p-3 rounded-2xl border border-[#c1c8c2]/40 shadow-xs text-center font-mono">
              <div className="px-3 py-1 border-r border-[#c1c8c2]/30">
                <span className="font-display font-bold text-xl text-[#012d1d] block">148+</span>
                <span className="text-[10px] text-[#717973] uppercase">Waypoints GPS</span>
              </div>
              <div className="px-3 py-1 border-r border-[#c1c8c2]/30">
                <span className="font-display font-bold text-xl text-[#a73918] block">34</span>
                <span className="text-[10px] text-[#717973] uppercase">Trạm Kiểm Lâm</span>
              </div>
              <div className="px-3 py-1">
                <span className="font-display font-bold text-xl text-[#3f6653] block">100%</span>
                <span className="text-[10px] text-[#717973] uppercase">Cập Nhật Tuần</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3 PILLARS DISCOVERY METRICS */}
      <section className="w-full bg-[#f1eedb] px-margin py-8 border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#717973] font-bold">
                Field Framework • 3 Trụ Cột Khám Phá
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#012d1d]">
                Phân Loại Dữ Liệu Theo Hệ Sinh Thái &amp; Địa Mạo
              </h2>
            </div>
            <span className="font-mono text-xs text-[#414844] bg-white px-3 py-1 rounded-lg border border-[#c1c8c2]/30">
              Định vị vệ tinh WGS84
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Pillar 1 */}
            <div className="p-5 bg-white rounded-2xl border-2 border-[#012d1d] shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-lg bg-[#012d1d]/10 text-[#012d1d] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">account_balance</span>
                  </span>
                  <span className="font-mono text-xs bg-[#012d1d] text-white px-2 py-0.5 rounded font-semibold">
                    Trụ Cột 01
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[#012d1d]">
                  Di Sản Văn Hóa &amp; Kiến Trúc
                </h3>
                <p className="text-xs text-[#414844] leading-relaxed">
                  Cung điện cổ, thành lũy, thánh địa Chăm Pa, tháp đá cổ xưa và đền chùa hang động linh thiêng.
                </p>
                <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Cố đô Huế</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Hội An</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Mỹ Sơn</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Thăng Long</span>
                </div>
              </div>
              <div className="pt-3 mt-3 border-t border-[#c1c8c2]/20 flex items-center justify-between font-mono text-xs">
                <span className="text-[#3f6653] font-bold">100% Cấp Phép UNESCO</span>
                <span className="text-[#012d1d] font-bold">28 Tọa độ</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-5 bg-white rounded-2xl border border-[#c1c8c2]/40 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-lg bg-[#a73918]/10 text-[#a73918] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">hiking</span>
                  </span>
                  <span className="font-mono text-xs bg-[#ffdbd1] text-[#3b0900] px-2 py-0.5 rounded font-semibold">
                    Trụ Cột 02
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[#012d1d]">
                  Địa Hình Núi Đồi &amp; Cung Trekking
                </h3>
                <p className="text-xs text-[#414844] leading-relaxed">
                  Sống núi hiểm trở, sống lưng mây bồng bềnh, vách karst nghìn trượng và rừng nguyên sinh đỗ quyên.
                </p>
                <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Fansipan 3.143m</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Tà Xùa</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Bạch Mộc</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Mã Pí Lèng</span>
                </div>
              </div>
              <div className="pt-3 mt-3 border-t border-[#c1c8c2]/20 flex items-center justify-between font-mono text-xs">
                <span className="text-[#a73918] font-bold">Độ dốc &gt;25° • Cấp 3-5</span>
                <span className="text-[#a73918] font-bold">52 Tuyến Trek</span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-5 bg-white rounded-2xl border border-[#c1c8c2]/40 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-lg bg-[#3f6653]/10 text-[#3f6653] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">sailing</span>
                  </span>
                  <span className="font-mono text-xs bg-[#c1ecd4] text-[#002114] px-2 py-0.5 rounded font-semibold">
                    Trụ Cột 03
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[#012d1d]">
                  Quần Đảo &amp; Vịnh Bờ Biển
                </h3>
                <p className="text-xs text-[#414844] leading-relaxed">
                  Vùng nước ngọc thạch tiền tiêu, rạn san hô cổ, vách đá núi lửa và hệ thống bãi rùa biển nguyên sơ.
                </p>
                <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Hạ Long &amp; Cát Bà</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Côn Đảo</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Phú Quý</span>
                  <span className="px-2 py-0.5 bg-[#f1eedb] rounded text-[#012d1d]">Vĩnh Hy</span>
                </div>
              </div>
              <div className="pt-3 mt-3 border-t border-[#c1c8c2]/20 flex items-center justify-between font-mono text-xs">
                <span className="text-[#3f6653] font-bold">Hải đồ WGS84</span>
                <span className="text-[#3f6653] font-bold">36 Hải Trình</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FIELD DATA CARDS STREAM */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-10 space-y-6">
        
        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#f1eedb] rounded-2xl border border-[#c1c8c2]/30">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="font-bold text-[#717973] uppercase mr-1">Bộ lọc thực địa:</span>
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'all' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
              }`}
            >
              Tất cả ({DESTINATIONS.length})
            </button>
            <button
              onClick={() => setFilterType('unesco')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'unesco' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
              }`}
            >
              Di Sản UNESCO
            </button>
            <button
              onClick={() => setFilterType('steep')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'steep' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
              }`}
            >
              Độ Dốc &gt;25°
            </button>
            <button
              onClick={() => setFilterType('ocean')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                filterType === 'ocean' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-white text-[#414844] hover:bg-[#e6e3d0]'
              }`}
            >
              Hải Phận &amp; Lặn Biển
            </button>
          </div>

          <span className="text-xs text-[#717973] font-mono">
            Đang hiển thị {filteredDestinations.length} mục tiêu
          </span>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((dest) => (
            <article 
              key={dest.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#c1c8c2]/30 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#012d1d]">
                  <img 
                    src={dest.image} 
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/90 via-[#012d1d]/30 to-transparent"></div>
                  
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 bg-white/90 rounded text-[11px] font-mono text-[#012d1d] font-bold">
                      EXP-{dest.region === 'Bắc' ? 'NW' : dest.region === 'Trung' ? 'CEN' : 'SO'}-{dest.id.slice(0, 3).toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 bg-[#012d1d] text-white rounded text-[11px] font-mono font-semibold">
                      {dest.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="font-mono text-[11px] text-[#c1ecd4] tracking-wider uppercase block">
                      {dest.subtitle} • {dest.coordinates.display}
                    </span>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white">
                      {dest.name}
                    </h3>
                  </div>
                </div>

                {/* Telemetry data sheet */}
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2 p-2.5 bg-[#f7f4e1] rounded-xl font-mono text-xs">
                    <div>
                      <span className="text-[#717973] block text-[10px]">Độ khó</span>
                      <strong className="text-[#a73918]">{dest.difficulty}</strong>
                    </div>
                    <div>
                      <span className="text-[#717973] block text-[10px]">Mùa tối ưu</span>
                      <strong className="text-[#012d1d]">{dest.season}</strong>
                    </div>
                    <div>
                      <span className="text-[#717973] block text-[10px]">Hải bạt</span>
                      <strong className="text-[#012d1d]">{dest.elevation || '10m'}</strong>
                    </div>
                    <div>
                      <span className="text-[#717973] block text-[10px]">Thời lượng</span>
                      <strong className="text-[#012d1d]">{dest.duration}</strong>
                    </div>
                  </div>

                  <p className="text-xs text-[#414844] line-clamp-2 leading-relaxed">
                    {dest.description}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 pt-0 border-t border-[#c1c8c2]/20 flex items-center justify-between gap-2 mt-2">
                <button
                  onClick={() => onSelectDestination(dest.id)}
                  className="flex-1 py-2 px-3 bg-[#f1eedb] hover:bg-[#e6e3d0] rounded-xl text-[#012d1d] font-mono text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  <span>Khảo sát</span>
                </button>

                <button
                  onClick={() => handleDownloadGpx(dest.name, `${dest.coordinates.lat},${dest.coordinates.lng}`)}
                  className="py-2 px-3 bg-[#012d1d] hover:bg-[#1b4332] text-white rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer shadow-xs"
                  title="Tải tệp GPS GPX"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>Tải GPX</span>
                </button>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* 5. RANGER STATIONS & EMERGENCY NETWORK */}
      <section className="w-full bg-[#f1eedb] py-16 px-margin border-t border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-red-100 text-[#a73918] font-mono text-xs font-bold rounded uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">emergency</span>
                <span>Mạng Lưới An Toàn &amp; Ứng Cứu Thực Địa 24/7</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d]">
                Bản Đồ Cứu Hộ &amp; Mạng Lưới Trạm Kiểm Lâm Địa Phương
              </h2>
              <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
                Tọa độ trạm cứu hộ, tần số bộ đàm VHF cứu nạn hàng hải/vùng cao và số hotline kết nối trực tiếp hạt kiểm lâm trước khi bước vào vùng hoang dã.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="px-3 py-1.5 bg-[#a73918] text-white rounded-lg font-bold flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-[16px]">call</span> SOS: 112 / 115
              </span>
              <span className="px-3 py-1.5 bg-[#012d1d] text-white rounded-lg font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">radio</span> Kênh VHF: 16 (156.8 MHz)
              </span>
            </div>
          </div>

          {/* 4 Ranger Stations Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            {RANGER_STATIONS.map((st) => (
              <div 
                key={st.id}
                className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/40 space-y-2.5 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-[#f1eedb] text-[#012d1d] text-[10px] font-bold">
                      {st.type}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>

                  <h4 className="font-display font-bold text-sm text-[#012d1d]">
                    {st.name}
                  </h4>
                  <p className="text-[11px] text-[#717973] font-sans">
                    {st.location}
                  </p>

                  <div className="space-y-1 pt-2 border-t border-[#c1c8c2]/20 text-[11px] text-[#414844]">
                    <div>Tọa độ: <strong className="text-[#012d1d]">{st.coordinates}</strong></div>
                    {st.elevation && <div>Độ cao: <strong>{st.elevation}</strong></div>}
                    <div>Hotline: <strong className="text-[#a73918]">{st.hotline}</strong></div>
                    <div className="text-[10px] text-[#717973] truncate">Đặc vụ: {st.specialty}</div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedStation(st);
                    setReportModalOpen(true);
                  }}
                  className="w-full mt-2 py-2 bg-[#f1eedb] hover:bg-[#012d1d] hover:text-white rounded-xl text-xs text-[#012d1d] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]">send_to_mobile</span>
                  <span>Báo danh xuất phát</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Report Departure Modal */}
      {reportModalOpen && selectedStation && (
        <div className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#fdfae7] rounded-2xl shadow-2xl border border-[#c1c8c2]/50 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-[#c1c8c2]/30 bg-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#a73918]">send_to_mobile</span>
                <h3 className="font-display font-bold text-sm text-[#012d1d]">
                  Báo Danh Xuất Phát Với Trạm Kiểm Lâm
                </h3>
              </div>
              <button onClick={() => setReportModalOpen(false)} className="text-[#717973] hover:text-[#1c1c11]">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={handleReportDeparture} className="p-5 space-y-3.5 text-xs">
              <div className="p-3 bg-white rounded-xl border border-[#c1c8c2]/30 space-y-1">
                <span className="text-[10px] font-mono text-[#a73918] font-bold uppercase block">Trạm Tiếp Nhận Báo Danh</span>
                <span className="font-display font-bold text-sm text-[#012d1d] block">{selectedStation.name}</span>
                <span className="text-[11px] text-[#717973] block">{selectedStation.location} • Hotline: {selectedStation.hotline}</span>
              </div>

              <div>
                <label className="block font-semibold text-[#1c1c11] mb-1">Tên Trưởng Đoàn / Người Liên Lạc</label>
                <input 
                  type="text" 
                  required
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Ví dụ: Hoàng Văn Tuấn"
                  className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-[#1c1c11] mb-1">Giờ Xuất Phát</label>
                  <input 
                    type="time" 
                    required
                    value={departureTime}
                    onChange={(e) => setDepartureTime(e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1c1c11] mb-1">Số Người</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="20"
                    required
                    value={memberCount}
                    onChange={(e) => setMemberCount(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#1c1c11] mb-1">Tuyến Đường Thám Hiểm Dự Kiến</label>
                <input 
                  type="text" 
                  required
                  value={trailName}
                  onChange={(e) => setTrailName(e.target.value)}
                  className="w-full px-3 py-2 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs focus:outline-none focus:border-[#012d1d]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setReportModalOpen(false)}
                  className="px-3 py-2 text-[#717973] hover:text-[#1c1c11] text-xs font-semibold cursor-pointer"
                >
                  Đóng
                </button>
                <button 
                  type="submit" 
                  disabled={reportedSuccess}
                  className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer disabled:opacity-75"
                >
                  {reportedSuccess ? 'Đang gửi...' : 'Gửi Báo Danh'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
