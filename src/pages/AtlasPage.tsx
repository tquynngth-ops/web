import React, { useState } from 'react';
import { DESTINATIONS } from '../data/mockData';
import { Destination, HeritagePillar, NavigationTab } from '../types';

interface AtlasPageProps {
  onSelectDestination: (id: string) => void;
  onOpenPermitModal: (destination: Destination) => void;
  onPlanTripWithDestination: (destination: Destination) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const AtlasPage: React.FC<AtlasPageProps> = ({
  onSelectDestination,
  onOpenPermitModal,
  onPlanTripWithDestination,
  onNavigateTab
}) => {
  const [selectedPillar, setSelectedPillar] = useState<'all' | HeritagePillar>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter states
  const [selectedRegions, setSelectedRegions] = useState<{ [key: string]: boolean }>({
    'Bắc': true,
    'Trung': true,
    'Tây Nguyên': true,
    'Nam': true,
  });

  const [selectedConsType, setSelectedConsType] = useState('all');
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [activeMapPin, setActiveMapPin] = useState<Destination>(DESTINATIONS[0]);
  const [mapLayer, setMapLayer] = useState<'topo' | 'satellite'>('topo');

  const toggleRegion = (reg: string) => {
    setSelectedRegions(prev => ({ ...prev, [reg]: !prev[reg] }));
  };

  const resetFilters = () => {
    setSelectedRegions({
      'Bắc': true,
      'Trung': true,
      'Tây Nguyên': true,
      'Nam': true,
    });
    setSelectedPillar('all');
    setSelectedConsType('all');
    setSelectedSeason('all');
    setSearchQuery('');
  };

  // Filtered destinations
  const filtered = DESTINATIONS.filter(d => {
    // Hidden gems are rendered in their dedicated section unless searched
    if (d.hiddenGem && !searchQuery) return false;

    // Pillar filter
    if (selectedPillar !== 'all' && d.category !== selectedPillar) return false;

    // Region filter
    if (!selectedRegions[d.region]) return false;

    // Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      const match = d.name.toLowerCase().includes(q) || 
                    d.subtitle.toLowerCase().includes(q) ||
                    d.description.toLowerCase().includes(q) ||
                    d.features.some(f => f.toLowerCase().includes(q));
      if (!match) return false;
    }

    return true;
  });

  const hiddenGems = DESTINATIONS.filter(d => d.hiddenGem);

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. HERO & ATLAS SEARCH SECTION */}
      <section className="relative w-full bg-[#f7f4e1] py-10 sm:py-14 px-margin border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-6">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-[#012d1d] font-mono text-xs uppercase tracking-widest font-semibold">
                <span className="material-symbols-outlined text-[18px]">travel_explore</span>
                <span>Atlas Chuyên Khảo Địa Lý &amp; Di Sản Việt Nam</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#012d1d] tracking-tight leading-tight">
                Hệ Tọa Độ Di Sản Văn Hóa &amp; Kỳ Quan Tự Nhiên
              </h1>
              <p className="text-sm sm:text-base text-[#414844] max-w-2xl leading-relaxed">
                Hệ thống dẫn giải dữ liệu chuyên sâu về 3 trụ cột địa lý linh thiêng: Quần thể Di sản Văn hóa Lịch sử, Đại ngàn Đỉnh non Hùng vĩ và Danh thắng Vịnh Biển Đảo thuần khiết.
              </p>
            </div>

            {/* Summary Pill Counter */}
            <div className="flex items-center gap-4 p-3 bg-[#f1eedb] rounded-2xl border border-[#c1c8c2]/40 shadow-xs self-start lg:self-auto">
              <div className="px-3 py-1 text-center">
                <span className="block font-display font-bold text-xl text-[#012d1d]">8</span>
                <span className="text-[10px] text-[#717973] uppercase font-mono font-semibold">UNESCO Thế giới</span>
              </div>
              <div className="w-px h-8 bg-[#c1c8c2]/50"></div>
              <div className="px-3 py-1 text-center">
                <span className="block font-display font-bold text-xl text-[#a73918]">3.143m</span>
                <span className="text-[10px] text-[#717973] uppercase font-mono font-semibold">Đỉnh cao nhất</span>
              </div>
              <div className="w-px h-8 bg-[#c1c8c2]/50"></div>
              <div className="px-3 py-1 text-center">
                <span className="block font-display font-bold text-xl text-[#012d1d]">3.260km</span>
                <span className="text-[10px] text-[#717973] uppercase font-mono font-semibold">Bờ biển hải đảo</span>
              </div>
            </div>
          </div>

          {/* Search Box */}
          <div className="p-3 bg-white rounded-2xl shadow-md border border-[#c1c8c2]/30 flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full flex items-center">
              <span className="material-symbols-outlined text-[#717973] ml-3 text-[22px]">map</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo cố đô, đền tháp Chăm, đỉnh núi (>2000m), vịnh biển hay hải đảo hoang sơ..."
                className="w-full pl-3 pr-4 py-2.5 bg-transparent text-sm text-[#1c1c11] placeholder:text-[#717973] focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[#f1eedb] rounded-xl text-xs text-[#414844] font-mono">
                <span className="material-symbols-outlined text-[16px] text-[#012d1d]">my_location</span>
                <span>Tọa độ trọng tâm: <strong>Đà Nẵng / Miền Trung</strong></span>
              </div>
              <button 
                onClick={() => {}}
                className="flex-1 md:flex-none px-6 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">search</span>
                <span>Tra cứu Atlas</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. 3 PILLARS QUICK NAVIGATION TABS & VIEW SWITCHER */}
      <section className="w-full bg-[#f1eedb] py-3 px-margin sticky top-20 z-40 shadow-xs border-b border-[#c1c8c2]/30 backdrop-blur-md bg-[#f1eedb]/95">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Pillar Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setSelectedPillar('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-[#012d1d] text-white shadow-sm'
                  : 'bg-white hover:bg-[#e6e3d0] text-[#1c1c11]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">dataset</span>
              <span>Toàn Cảnh Atlas ({DESTINATIONS.filter(d => !d.hiddenGem).length})</span>
            </button>
            <button
              onClick={() => setSelectedPillar('heritage')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'heritage'
                  ? 'bg-[#012d1d] text-white shadow-sm'
                  : 'bg-white hover:bg-[#e6e3d0] text-[#1c1c11]'
              }`}
            >
              <span>🏛️</span>
              <span>Di Sản Văn Hóa &amp; Lịch Sử</span>
            </button>
            <button
              onClick={() => setSelectedPillar('mountain')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'mountain'
                  ? 'bg-[#012d1d] text-white shadow-sm'
                  : 'bg-white hover:bg-[#e6e3d0] text-[#1c1c11]'
              }`}
            >
              <span>⛰️</span>
              <span>Đại Ngàn &amp; Núi Non Hùng Vĩ</span>
            </button>
            <button
              onClick={() => setSelectedPillar('ocean')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'ocean'
                  ? 'bg-[#012d1d] text-white shadow-sm'
                  : 'bg-white hover:bg-[#e6e3d0] text-[#1c1c11]'
              }`}
            >
              <span>🌊</span>
              <span>Vịnh Biển &amp; Hải Đảo Thuần Khiết</span>
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-white p-1 rounded-xl border border-[#c1c8c2]/30 shadow-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#012d1d] text-white shadow-xs'
                  : 'text-[#414844] hover:text-[#012d1d]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">grid_view</span>
              <span>Danh mục thẻ</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#012d1d] text-white shadow-xs'
                  : 'text-[#414844] hover:text-[#012d1d]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">share_location</span>
              <span>Tọa độ thực địa</span>
            </button>
          </div>

        </div>
      </section>

      {/* 3. MAIN ATLAS EXPLORER LAYOUT */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Filter Sidebar (3 cols) */}
          <aside className="lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white p-5 rounded-2xl border border-[#c1c8c2]/30 shadow-xs space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#c1c8c2]/30">
                <div className="flex items-center gap-2 text-[#012d1d] font-display font-bold text-sm">
                  <span className="material-symbols-outlined text-[20px]">tune</span>
                  <span>Bộ Lọc Atlas</span>
                </div>
                <button 
                  onClick={resetFilters}
                  className="text-xs text-[#a73918] font-semibold hover:underline cursor-pointer"
                >
                  Đặt lại
                </button>
              </div>

              {/* Filter 1: Vùng Lãnh thổ */}
              <div className="space-y-2.5">
                <span className="text-xs font-display font-bold text-[#012d1d] uppercase tracking-wider block">
                  Vùng Lãnh Thổ &amp; Địa Lý
                </span>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={selectedRegions['Bắc']}
                      onChange={() => toggleRegion('Bắc')}
                      className="w-4 h-4 accent-[#012d1d] rounded"
                    />
                    <span className="text-[#1c1c11]">Miền Bắc (Tây Bắc &amp; Đông Bắc)</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={selectedRegions['Trung']}
                      onChange={() => toggleRegion('Trung')}
                      className="w-4 h-4 accent-[#012d1d] rounded"
                    />
                    <span className="text-[#1c1c11]">Miền Trung &amp; Duyên Hải</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={selectedRegions['Tây Nguyên']}
                      onChange={() => toggleRegion('Tây Nguyên')}
                      className="w-4 h-4 accent-[#012d1d] rounded"
                    />
                    <span className="text-[#1c1c11]">Tây Nguyên &amp; Cao Nguyên</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={selectedRegions['Nam']}
                      onChange={() => toggleRegion('Nam')}
                      className="w-4 h-4 accent-[#012d1d] rounded"
                    />
                    <span className="text-[#1c1c11]">Miền Nam &amp; Hải Đảo Xa</span>
                  </label>
                </div>
              </div>

              {/* Filter 2: Mùa Đẹp Nhất */}
              <div className="space-y-2.5 pt-3 border-t border-[#c1c8c2]/20">
                <span className="text-xs font-display font-bold text-[#012d1d] uppercase tracking-wider block">
                  Mùa Đẹp Nhất Trong Năm
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button 
                    onClick={() => setSelectedSeason('xuan')}
                    className={`py-2 px-2.5 rounded-lg text-center transition-all cursor-pointer font-medium ${
                      selectedSeason === 'xuan' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-[#f1eedb] text-[#1c1c11] hover:bg-[#e6e3d0]'
                    }`}
                  >
                    Xuân (Th1-Th4)
                  </button>
                  <button 
                    onClick={() => setSelectedSeason('he')}
                    className={`py-2 px-2.5 rounded-lg text-center transition-all cursor-pointer font-medium ${
                      selectedSeason === 'he' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-[#f1eedb] text-[#1c1c11] hover:bg-[#e6e3d0]'
                    }`}
                  >
                    Hè (Th5-Th7)
                  </button>
                  <button 
                    onClick={() => setSelectedSeason('thu')}
                    className={`py-2 px-2.5 rounded-lg text-center transition-all cursor-pointer font-medium ${
                      selectedSeason === 'thu' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-[#f1eedb] text-[#1c1c11] hover:bg-[#e6e3d0]'
                    }`}
                  >
                    Thu (Th8-Th10)
                  </button>
                  <button 
                    onClick={() => setSelectedSeason('dong')}
                    className={`py-2 px-2.5 rounded-lg text-center transition-all cursor-pointer font-medium ${
                      selectedSeason === 'dong' ? 'bg-[#012d1d] text-white shadow-xs' : 'bg-[#f1eedb] text-[#1c1c11] hover:bg-[#e6e3d0]'
                    }`}
                  >
                    Đông (Th11-Th1)
                  </button>
                </div>
              </div>

              {/* Eco Badge */}
              <div className="p-3 bg-[#f7f4e1] rounded-xl border border-[#c1c8c2]/30 flex items-start gap-2.5 text-xs text-[#414844]">
                <span className="material-symbols-outlined text-[#3f6653] text-[20px] shrink-0 mt-0.5">verified_user</span>
                <p className="leading-snug">
                  Mọi danh thắng trong Atlas đều tuân thủ Bộ quy tắc Bảo tồn Di sản và Du lịch Xanh không rác thải.
                </p>
              </div>

            </div>
          </aside>

          {/* Main Stream (9 cols) */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Top Status Line */}
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm text-[#414844]">
                Hiển thị <strong className="text-[#012d1d] font-semibold">{filtered.length} địa danh chuyên khảo</strong> tiêu biểu 3 miền
              </div>
              <div className="flex items-center gap-2 text-xs text-[#717973]">
                <span>Sắp xếp:</span>
                <select className="bg-transparent text-[#012d1d] font-semibold focus:outline-none cursor-pointer">
                  <option>Cấp bảo tồn di sản ưu tiên</option>
                  <option>Độ cao địa mạo giảm dần</option>
                  <option>Đánh giá cộng đồng cao nhất (4.9+)</option>
                  <option>Lộ trình mùa Thu - Đông</option>
                </select>
              </div>
            </div>

            {/* VIEW MODE: GRID */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map(dest => (
                  <article 
                    key={dest.id}
                    className="bg-white rounded-2xl overflow-hidden border border-[#c1c8c2]/30 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#012d1d]">
                      <img 
                        src={dest.image} 
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/85 via-[#012d1d]/20 to-transparent"></div>
                      
                      {/* Top Badges */}
                      <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-full text-[11px] text-[#012d1d] font-bold shadow-xs">
                          {dest.badge}
                        </span>
                        <span className="px-2.5 py-1 bg-[#3f6653] text-white rounded-full text-[11px] font-semibold shadow-xs">
                          {dest.conservationStatus.replace('Di sản Thế giới ', '')}
                        </span>
                      </div>

                      {/* Title on Image */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-between items-end text-white">
                        <div>
                          <span className="text-[11px] uppercase tracking-wider text-[#c1ecd4] font-mono block">
                            {dest.subtitle}
                          </span>
                          <h3 className="font-display font-bold text-lg text-white">
                            {dest.name}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1 bg-[#012d1d]/80 px-2 py-1 rounded text-xs font-bold text-white shrink-0">
                          <span className="text-[#fe7952]">★</span>
                          <span>{dest.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                      <div className="space-y-2">
                        <p className="text-xs text-[#414844] line-clamp-2 leading-relaxed">
                          {dest.description}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#c1c8c2]/20 text-xs text-[#717973] font-mono">
                          <div>
                            Mùa đẹp: <strong className="text-[#1c1c11]">{dest.season}</strong>
                          </div>
                          <div>
                            Độ khó: <strong className="text-[#a73918]">{dest.difficulty}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-[#c1c8c2]/20">
                        <div className="text-xs">
                          <span className="text-[#717973] block text-[10px]">Thời lượng gợi ý</span>
                          <span className="font-bold text-[#012d1d]">{dest.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onSelectDestination(dest.id)}
                            className="px-3.5 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span>Xem chi tiết</span>
                            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              /* VIEW MODE: INTERACTIVE TOPO & COORDINATES MAP */
              <div className="bg-white rounded-3xl p-6 border border-[#c1c8c2]/30 shadow-sm space-y-6">
                
                {/* Visual Topo Map Frame */}
                <div className="relative w-full h-[480px] rounded-2xl overflow-hidden bg-[#012d1d] border border-[#c1c8c2]/40">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfxSuRDoZ5BvoFXxoB5wHXG08IJN5ZG9w1isi_96e3JkoeSzLK2w9WrgLurtVnCwQIHggvXfpoJViQLBBPux5SDsGfDgpXSbFGR9KLaUW8WvpqPYgLOV_tl-CcHosm5EEogU2ug-TKjeA5fDAgsvfkhql5HoqQXB0JEQBoqoUaD44s2g_8YXp2MP6KPdhAlJjZdIGTp98AaQTACzphL4lmKtOiT8i7QWh63qIU5myNihakpveclCGi" 
                    alt="Bản đồ trắc địa di sản Việt Nam"
                    className={`w-full h-full object-cover transition-all duration-700 ${mapLayer === 'satellite' ? 'contrast-125 saturate-150' : 'opacity-85'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 via-transparent to-[#012d1d]/30"></div>

                  {/* Layer Control Bar */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs">
                    <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#c1c8c2]/50 font-mono text-[#012d1d] font-bold flex items-center gap-1.5 shadow-sm">
                      <span className="material-symbols-outlined text-[16px] text-[#a73918]">explore</span>
                      <span>Hệ Tọa Độ WGS84 • 8°10'B – 23°23'B</span>
                    </div>

                    <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md p-1 rounded-lg border border-[#c1c8c2]/40 shadow-sm">
                      <button 
                        onClick={() => setMapLayer('topo')}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                          mapLayer === 'topo' ? 'bg-[#012d1d] text-white' : 'text-[#414844]'
                        }`}
                      >
                        Bản đồ địa mạo
                      </button>
                      <button 
                        onClick={() => setMapLayer('satellite')}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                          mapLayer === 'satellite' ? 'bg-[#012d1d] text-white' : 'text-[#414844]'
                        }`}
                      >
                        Vệ tinh viễn thám
                      </button>
                    </div>
                  </div>

                  {/* Interactive Pins on Map */}
                  {/* Fansipan */}
                  <button
                    onClick={() => setActiveMapPin(DESTINATIONS.find(d => d.id === 'fansipan') || DESTINATIONS[0])}
                    className="absolute top-[20%] left-[22%] group cursor-pointer focus:outline-none"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-lg border border-[#c1c8c2] text-xs font-bold text-[#012d1d] hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[14px] text-[#fe7952]">landscape</span>
                      <span>Fansipan 3.143m</span>
                    </div>
                  </button>

                  {/* Ha Long */}
                  <button
                    onClick={() => setActiveMapPin(DESTINATIONS.find(d => d.id === 'ha-long-cat-ba') || DESTINATIONS[0])}
                    className="absolute top-[28%] left-[45%] group cursor-pointer focus:outline-none"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-lg border border-[#c1c8c2] text-xs font-bold text-[#012d1d] hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[14px] text-teal-600">water</span>
                      <span>Vịnh Hạ Long &amp; Cát Bà</span>
                    </div>
                  </button>

                  {/* Hue */}
                  <button
                    onClick={() => setActiveMapPin(DESTINATIONS.find(d => d.id === 'co-do-hue') || DESTINATIONS[0])}
                    className="absolute top-[48%] left-[54%] group cursor-pointer focus:outline-none"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-lg border border-[#c1c8c2] text-xs font-bold text-[#012d1d] hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[14px] text-[#a73918]">temple_buddhist</span>
                      <span>Cố Đô Huế</span>
                    </div>
                  </button>

                  {/* Con Dao */}
                  <button
                    onClick={() => setActiveMapPin(DESTINATIONS.find(d => d.id === 'con-dao') || DESTINATIONS[0])}
                    className="absolute top-[82%] left-[68%] group cursor-pointer focus:outline-none"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <div className="flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-lg border border-[#c1c8c2] text-xs font-bold text-[#012d1d] hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-[14px] text-blue-600">sailing</span>
                      <span>Côn Đảo Ramsar</span>
                    </div>
                  </button>

                  {/* Active Pin Callout Card */}
                  <div className="absolute bottom-4 left-4 right-4 max-w-md bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#c1c8c2]/50 flex items-center justify-between gap-3 animate-fadeIn">
                    <img 
                      src={activeMapPin.image} 
                      alt={activeMapPin.name} 
                      className="w-16 h-16 rounded-xl object-cover shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-mono text-[#a73918] uppercase tracking-wider block font-bold">
                        Tọa độ: {activeMapPin.coordinates.display}
                      </span>
                      <h4 className="font-display font-bold text-sm text-[#012d1d] truncate">
                        {activeMapPin.name}
                      </h4>
                      <p className="text-[11px] text-[#414844] truncate">
                        {activeMapPin.subtitle} • {activeMapPin.duration}
                      </p>
                    </div>
                    <button
                      onClick={() => onSelectDestination(activeMapPin.id)}
                      className="px-3 py-1.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg shrink-0 transition-colors"
                    >
                      Chi tiết
                    </button>
                  </div>

                </div>

                <div className="flex items-center justify-between text-xs text-[#717973] font-mono">
                  <span>Nhấp vào điểm ghim trên bản đồ để tra cứu thực địa.</span>
                  <button onClick={() => onNavigateTab('field-notebook')} className="text-[#a73918] font-bold hover:underline">
                    Xem trạm kiểm lâm &amp; tải tệp GPX →
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* 4. SECTION: TỌA ĐỘ BÍ MẬT (HIDDEN GEMS) */}
      <section className="w-full bg-[#f7f4e1] py-16 px-margin border-t border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffdbd1] text-[#862201] rounded-full text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]">visibility_off</span>
                <span>Chưa Xuất Hiện Trên Bản Đồ Tour Số Đông</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d] tracking-tight">
                Tọa Độ Bí Mật (Hidden Gems Chuyên Khảo)
              </h2>
              <p className="text-xs sm:text-sm text-[#414844] max-w-2xl leading-relaxed">
                Tuyển chọn các tọa độ nguyên sơ yêu cầu ý thức bảo tồn tối đa, giới hạn dưới 15 du khách mỗi ngày nhằm gìn giữ sự vẹn toàn của tự nhiên bản địa.
              </p>
            </div>
          </div>

          {/* 3 Curated Hidden Gems Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hiddenGems.map(gem => (
              <div 
                key={gem.id}
                className="p-5 bg-white rounded-2xl shadow-xs hover:shadow-lg border border-[#c1c8c2]/30 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="relative w-full h-48 rounded-xl overflow-hidden bg-[#f1eedb]">
                    <img 
                      src={gem.image} 
                      alt={gem.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-[#012d1d] text-white text-[11px] font-mono font-bold rounded-full">
                      {gem.badge}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#717973]">
                      <span>{gem.subtitle}</span>
                      <span className="text-[#a73918] font-bold">Giấy phép kiểm lâm</span>
                    </div>
                    <h3 className="font-display font-bold text-base text-[#012d1d] mt-1 group-hover:text-[#a73918] transition-colors">
                      {gem.name}
                    </h3>
                    <p className="text-xs text-[#414844] mt-2 leading-relaxed">
                      {gem.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-[#c1c8c2]/20 mt-4">
                  <span className="text-xs text-[#717973] font-mono">{gem.difficulty}</span>
                  <button 
                    onClick={() => onOpenPermitModal(gem)}
                    className="px-3 py-1.5 bg-[#f1eedb] hover:bg-[#012d1d] hover:text-white rounded-lg text-[#012d1d] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Đăng ký cấp phép
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
