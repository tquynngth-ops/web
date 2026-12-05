import React, { useState } from 'react';
import { DESTINATIONS } from '../data/mockData';
import { Destination } from '../types';

interface DestinationsPageProps {
  onSelectDestination: (id: string) => void;
  onPlanTripWithDestination: (destination: Destination) => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({
  onSelectDestination,
  onPlanTripWithDestination
}) => {
  const [search, setSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<number | 'all'>('all');
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [budgetLimit, setBudgetLimit] = useState<number>(20); // in millions VNĐ
  const [sortBy, setSortBy] = useState<'rating' | 'name' | 'difficulty'>('rating');

  const filteredDestinations = DESTINATIONS.filter(d => {
    // Search query
    if (search) {
      const q = search.toLowerCase();
      const match = d.name.toLowerCase().includes(q) ||
                    d.subtitle.toLowerCase().includes(q) ||
                    d.description.toLowerCase().includes(q) ||
                    d.features.some(f => f.toLowerCase().includes(q));
      if (!match) return false;
    }

    // Region
    if (selectedRegion !== 'all') {
      if (selectedRegion === 'bac' && d.region !== 'Bắc') return false;
      if (selectedRegion === 'trung' && d.region !== 'Trung') return false;
      if (selectedRegion === 'taynguyen' && d.region !== 'Tây Nguyên') return false;
      if (selectedRegion === 'nam' && d.region !== 'Nam') return false;
    }

    // Difficulty
    if (selectedDifficulty !== 'all') {
      if (selectedDifficulty === 1 && d.difficultyLevel > 2) return false;
      if (selectedDifficulty === 3 && d.difficultyLevel !== 3) return false;
      if (selectedDifficulty === 4 && d.difficultyLevel < 4) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'difficulty') return b.difficultyLevel - a.difficultyLevel;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="flex flex-col w-full">
      
      {/* Header & Search Banner */}
      <section className="relative w-full bg-[#f7f4e1] py-10 px-margin border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-[#012d1d] font-mono text-xs uppercase tracking-widest font-semibold">
                <span className="material-symbols-outlined text-[18px]">explore</span>
                <span>Bản Đồ Viễn Du &amp; Sinh Thái Việt Nam</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#012d1d] tracking-tight">
                Kho Tàng Địa Điểm Khám Phá &amp; Kỳ Quan Thiên Nhiên
              </h1>
              <p className="text-sm sm:text-base text-[#414844] max-w-2xl leading-relaxed">
                Tuyển tập 120+ tọa độ hoang sơ vượt khỏi dấu chân du lịch đại trà, gìn giữ chuẩn sinh thái nguyên bản từ rẻo cao Tây Bắc đến thềm san hô biển khơi.
              </p>
            </div>

            <div className="flex items-center gap-4 p-3 bg-[#f1eedb] rounded-2xl border border-[#c1c8c2]/40 text-center text-xs font-mono">
              <div className="px-3">
                <span className="block font-bold text-xl text-[#012d1d] font-display">63+</span>
                <span className="text-[#717973] uppercase text-[10px]">Khu bảo tồn</span>
              </div>
              <div className="w-px h-8 bg-[#c1c8c2]/50"></div>
              <div className="px-3">
                <span className="block font-bold text-xl text-[#a73918] font-display">100%</span>
                <span className="text-[#717973] uppercase text-[10px]">Không rác thải</span>
              </div>
              <div className="w-px h-8 bg-[#c1c8c2]/50"></div>
              <div className="px-3">
                <span className="block font-bold text-xl text-[#012d1d] font-display">4.92</span>
                <span className="text-[#717973] uppercase text-[10px]">Độ hài lòng</span>
              </div>
            </div>
          </div>

          {/* Quick Search Box */}
          <div className="p-3 bg-white rounded-2xl shadow-md border border-[#c1c8c2]/30 flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full flex items-center">
              <span className="material-symbols-outlined text-[#717973] ml-3 text-[22px]">travel_explore</span>
              <input 
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm theo tỉnh thành, đỉnh núi, vườn quốc gia (vd: Phong Nha, Tà Xùa, Côn Đảo...)"
                className="w-full pl-3 pr-4 py-2.5 bg-transparent text-sm text-[#1c1c11] placeholder:text-[#717973] focus:outline-none"
              />
              {search && (
                <button 
                  onClick={() => setSearch('')}
                  className="mr-3 text-[#717973] hover:text-[#1c1c11]"
                >
                  <span className="material-symbols-outlined text-[18px]">cancel</span>
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[#f1eedb] rounded-xl text-xs text-[#414844] font-mono">
                <span className="material-symbols-outlined text-[16px] text-[#012d1d]">near_me</span>
                <span>Gần bạn nhất: <strong>Pù Luông (142km)</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Explorer Layout */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar Filter (3 cols) */}
          <aside className="lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white p-5 rounded-2xl border border-[#c1c8c2]/30 shadow-xs space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#c1c8c2]/30">
                <div className="flex items-center gap-2 text-[#012d1d] font-display font-bold text-sm">
                  <span className="material-symbols-outlined text-[20px]">tune</span>
                  <span>Bộ Lọc Khám Phá</span>
                </div>
                <button 
                  onClick={() => {
                    setSelectedRegion('all');
                    setSelectedDifficulty('all');
                    setSelectedSeason('all');
                    setBudgetLimit(20);
                    setSearch('');
                  }}
                  className="text-xs text-[#a73918] font-semibold hover:underline cursor-pointer"
                >
                  Đặt lại
                </button>
              </div>

              {/* Vùng lãnh thổ */}
              <div className="space-y-2">
                <span className="text-xs font-display font-bold text-[#012d1d] uppercase tracking-wider block">
                  Vùng Lãnh Thổ
                </span>
                <div className="space-y-1.5 text-xs">
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <span className="text-[#1c1c11]">Tất cả vùng miền</span>
                    <input 
                      type="radio" 
                      name="region" 
                      checked={selectedRegion === 'all'} 
                      onChange={() => setSelectedRegion('all')}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <span className="text-[#1c1c11]">Tây Bắc &amp; Đông Bắc</span>
                    <input 
                      type="radio" 
                      name="region" 
                      checked={selectedRegion === 'bac'} 
                      onChange={() => setSelectedRegion('bac')}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <span className="text-[#1c1c11]">Duyên Hải Miền Trung</span>
                    <input 
                      type="radio" 
                      name="region" 
                      checked={selectedRegion === 'trung'} 
                      onChange={() => setSelectedRegion('trung')}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <span className="text-[#1c1c11]">Cao Nguyên Tây Nguyên</span>
                    <input 
                      type="radio" 
                      name="region" 
                      checked={selectedRegion === 'taynguyen'} 
                      onChange={() => setSelectedRegion('taynguyen')}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <span className="text-[#1c1c11]">Nam Bộ &amp; Quần Đảo</span>
                    <input 
                      type="radio" 
                      name="region" 
                      checked={selectedRegion === 'nam'} 
                      onChange={() => setSelectedRegion('nam')}
                      className="accent-[#012d1d]"
                    />
                  </label>
                </div>
              </div>

              {/* Cấp độ thử thách */}
              <div className="space-y-2 pt-3 border-t border-[#c1c8c2]/20">
                <span className="text-xs font-display font-bold text-[#012d1d] uppercase tracking-wider block">
                  Cấp Độ Thử Thách
                </span>
                <div className="space-y-1.5 text-xs">
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <span className="text-[#1c1c11]">Mọi cấp độ</span>
                    <input 
                      type="radio" 
                      name="difficulty" 
                      checked={selectedDifficulty === 'all'} 
                      onChange={() => setSelectedDifficulty('all')}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3f6653]"></span>
                      <span className="text-[#1c1c11]">Thư thái (Level 1-2)</span>
                    </div>
                    <input 
                      type="radio" 
                      name="difficulty" 
                      checked={selectedDifficulty === 1} 
                      onChange={() => setSelectedDifficulty(1)}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#fe7952]"></span>
                      <span className="text-[#1c1c11]">Vừa phải (Level 3)</span>
                    </div>
                    <input 
                      type="radio" 
                      name="difficulty" 
                      checked={selectedDifficulty === 3} 
                      onChange={() => setSelectedDifficulty(3)}
                      className="accent-[#012d1d]"
                    />
                  </label>
                  <label className="flex items-center justify-between p-1.5 rounded-lg hover:bg-[#f1eedb] cursor-pointer">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#a73918]"></span>
                      <span className="text-[#1c1c11]">Thách thức (Level 4-5)</span>
                    </div>
                    <input 
                      type="radio" 
                      name="difficulty" 
                      checked={selectedDifficulty === 4} 
                      onChange={() => setSelectedDifficulty(4)}
                      className="accent-[#012d1d]"
                    />
                  </label>
                </div>
              </div>

              {/* Ngân sách dự kiến */}
              <div className="space-y-2 pt-3 border-t border-[#c1c8c2]/20">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-display font-bold text-[#012d1d]">Ngân Sách Tối Đa</span>
                  <span className="font-mono text-[#a73918] font-bold">{budgetLimit} Triệu VNĐ</span>
                </div>
                <input 
                  type="range"
                  min="2"
                  max="25"
                  value={budgetLimit}
                  onChange={(e) => setBudgetLimit(parseInt(e.target.value))}
                  className="w-full accent-[#012d1d] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#717973] font-mono">
                  <span>2 Triệu</span>
                  <span>12 Triệu</span>
                  <span>25 Triệu</span>
                </div>
              </div>

              {/* Eco Badge */}
              <div className="p-3 bg-[#f7f4e1] rounded-xl border border-[#c1c8c2]/30 flex items-start gap-2.5 text-xs text-[#414844]">
                <span className="material-symbols-outlined text-[#3f6653] text-[20px] shrink-0 mt-0.5">verified_user</span>
                <p className="leading-snug">
                  Mọi địa danh hiển thị đều có thỏa thuận bảo vệ cảnh quan với cộng đồng dân cư bản địa.
                </p>
              </div>

            </div>
          </aside>

          {/* Destinations Grid (9 cols) */}
          <div className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Status bar */}
            <div className="flex items-center justify-between">
              <div className="text-xs sm:text-sm text-[#414844]">
                Hiển thị <strong className="text-[#012d1d] font-bold">{filteredDestinations.length} kỳ quan &amp; di sản</strong>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#717973]">
                <span>Sắp xếp:</span>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-[#012d1d] font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="rating">Đánh giá cao nhất (4.9+)</option>
                  <option value="difficulty">Độ thử thách cao</option>
                  <option value="name">Tên địa danh (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredDestinations.map(d => (
                <article 
                  key={d.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#c1c8c2]/30 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#012d1d]">
                    <img 
                      src={d.image} 
                      alt={d.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/85 via-[#012d1d]/20 to-transparent"></div>
                    
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-full text-[11px] text-[#012d1d] font-bold shadow-xs">
                        {d.badge}
                      </span>
                      <span className="px-2.5 py-1 bg-[#3f6653] text-white rounded-full text-[11px] font-semibold shadow-xs">
                        Eco Certified
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex justify-between items-end text-white">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#c1ecd4] font-mono block">
                          {d.subtitle}
                        </span>
                        <h3 className="font-display font-bold text-lg text-white">
                          {d.name}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1 bg-[#012d1d]/80 px-2 py-1 rounded text-xs font-bold text-white shrink-0">
                        <span className="text-[#fe7952]">★</span>
                        <span>{d.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col justify-between flex-1 gap-4">
                    <div className="space-y-2">
                      <p className="text-xs text-[#414844] line-clamp-2 leading-relaxed">
                        {d.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#c1c8c2]/20 text-xs text-[#717973] font-mono">
                        <div>
                          Mùa đẹp: <strong className="text-[#1c1c11]">{d.season}</strong>
                        </div>
                        <div>
                          Độ khó: <strong className="text-[#a73918]">{d.difficulty}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-[#c1c8c2]/20">
                      <div className="text-xs">
                        <span className="text-[#717973] block text-[10px]">Thời lượng gợi ý</span>
                        <span className="font-bold text-[#012d1d]">{d.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSelectDestination(d.id)}
                          className="px-3.5 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>Chi tiết &amp; Lịch trình</span>
                          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredDestinations.length === 0 && (
              <div className="py-20 text-center text-[#717973] space-y-3 bg-white rounded-2xl border border-[#c1c8c2]/30">
                <span className="material-symbols-outlined text-[48px] text-[#c1c8c2]">travel_explore</span>
                <p className="font-display font-semibold text-sm text-[#012d1d]">
                  Không tìm thấy địa điểm nào với tiêu chí lọc hiện tại
                </p>
                <button
                  onClick={() => {
                    setSelectedRegion('all');
                    setSelectedDifficulty('all');
                    setSearch('');
                  }}
                  className="px-4 py-2 bg-[#012d1d] text-white text-xs font-semibold rounded-lg hover:bg-[#1b4332] transition-colors cursor-pointer"
                >
                  Xóa bộ lọc
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};
