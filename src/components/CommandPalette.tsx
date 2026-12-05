import React, { useState, useEffect, useRef } from 'react';
import { DESTINATIONS, EXPERIENCES, EVENTS, STORE_PRODUCTS } from '../data/mockData';
import { NavigationTab } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDestination: (destId: string) => void;
  onSelectExperience: (expId: string) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectDestination,
  onSelectExperience,
  onNavigateTab
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  const filteredDestinations = DESTINATIONS.filter(d => 
    !normalizedQuery || 
    d.name.toLowerCase().includes(normalizedQuery) ||
    d.subtitle.toLowerCase().includes(normalizedQuery) ||
    d.coordinates.display.toLowerCase().includes(normalizedQuery) ||
    d.features.some(f => f.toLowerCase().includes(normalizedQuery))
  ).slice(0, 5);

  const filteredExperiences = EXPERIENCES.filter(e =>
    !normalizedQuery ||
    e.title.toLowerCase().includes(normalizedQuery) ||
    e.location.toLowerCase().includes(normalizedQuery) ||
    e.description.toLowerCase().includes(normalizedQuery)
  ).slice(0, 4);

  const filteredEvents = EVENTS.filter(ev =>
    !normalizedQuery ||
    ev.title.toLowerCase().includes(normalizedQuery) ||
    ev.location.toLowerCase().includes(normalizedQuery)
  ).slice(0, 3);

  const filteredProducts = STORE_PRODUCTS.filter(p =>
    !normalizedQuery ||
    p.name.toLowerCase().includes(normalizedQuery) ||
    p.origin.toLowerCase().includes(normalizedQuery) ||
    p.subtitle.toLowerCase().includes(normalizedQuery)
  ).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#fdfae7] rounded-2xl shadow-2xl border border-[#c1c8c2]/50 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#c1c8c2]/30 bg-white">
          <span className="material-symbols-outlined text-[#717973] text-[22px]">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo địa danh, đỉnh núi, hang động, tọa độ GPS hoặc bài viết..."
            className="w-full bg-transparent border-0 outline-none text-[#1c1c11] text-sm font-body placeholder:text-[#717973]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#717973] hover:text-[#1c1c11] text-xs font-mono px-1.5 py-0.5 rounded bg-[#f1eedb]"
            >
              Xóa
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[#f1eedb] text-[#717973] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Results Stream */}
        <div className="overflow-y-auto p-4 space-y-5 no-scrollbar">
          
          {/* Quick Page Jump Actions */}
          {!normalizedQuery && (
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#717973] font-bold block mb-2 px-2">
                Chuyển Đến Nhanh
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => { onNavigateTab('atlas'); onClose(); }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/30 text-left transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#012d1d]">map</span>
                  <div>
                    <span className="font-display font-semibold text-xs text-[#012d1d] block">Atlas Di Sản</span>
                    <span className="text-[10px] text-[#717973]">3 Trụ cột địa mạo</span>
                  </div>
                </button>
                <button
                  onClick={() => { onNavigateTab('planner'); onClose(); }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/30 text-left transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#a73918]">route</span>
                  <div>
                    <span className="font-display font-semibold text-xs text-[#012d1d] block">Lập Kế Hoạch</span>
                    <span className="text-[10px] text-[#717973]">Timeline &amp; Dự toán</span>
                  </div>
                </button>
                <button
                  onClick={() => { onNavigateTab('magazine'); onClose(); }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/30 text-left transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#3f6653]">panorama</span>
                  <div>
                    <span className="font-display font-semibold text-xs text-[#012d1d] block">Panorama 21:9</span>
                    <span className="text-[10px] text-[#717973]">Nhiếp ảnh khổ rộng</span>
                  </div>
                </button>
                <button
                  onClick={() => { onNavigateTab('shop'); onClose(); }}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/30 text-left transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px] text-[#a73918]">shopping_bag</span>
                  <div>
                    <span className="font-display font-semibold text-xs text-[#012d1d] block">Mua sắm</span>
                    <span className="text-[10px] text-[#717973]">Giỏ hàng &amp; Thanh toán</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Destinations Category */}
          {filteredDestinations.length > 0 && (
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#717973] font-bold block mb-2 px-2">
                Địa Danh Di Sản &amp; Kỳ Quan ({filteredDestinations.length})
              </span>
              <div className="space-y-1.5">
                {filteredDestinations.map(d => (
                  <button
                    key={d.id}
                    onClick={() => {
                      onSelectDestination(d.id);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/20 text-left transition-colors group cursor-pointer"
                  >
                    <img 
                      src={d.image} 
                      alt={d.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-xs sm:text-sm text-[#012d1d] group-hover:text-[#a73918] truncate transition-colors">
                          {d.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#a73918] shrink-0 font-medium">
                          ★ {d.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#717973] truncate">
                        <span>{d.subtitle}</span>
                        <span>•</span>
                        <span className="font-mono">{d.coordinates.display}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Experiences Category */}
          {filteredExperiences.length > 0 && (
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#717973] font-bold block mb-2 px-2">
                Trải Nghiệm Hoạt Động ({filteredExperiences.length})
              </span>
              <div className="space-y-1.5">
                {filteredExperiences.map(exp => (
                  <button
                    key={exp.id}
                    onClick={() => {
                      onSelectExperience(exp.id);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/20 text-left transition-colors group cursor-pointer"
                  >
                    <img 
                      src={exp.image} 
                      alt={exp.title}
                      className="w-12 h-12 rounded-lg object-cover shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-xs sm:text-sm text-[#012d1d] group-hover:text-[#a73918] truncate transition-colors">
                          {exp.title}
                        </span>
                        <span className="font-mono text-[11px] text-[#012d1d] font-bold shrink-0">
                          {exp.price.toLocaleString('vi-VN')} ₫
                        </span>
                      </div>
                      <div className="text-[11px] text-[#717973] truncate">
                        {exp.location} • {exp.duration} • {exp.stamina}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Events Category */}
          {filteredEvents.length > 0 && (
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#717973] font-bold block mb-2 px-2">
                Sự Kiện &amp; Lễ Hội ({filteredEvents.length})
              </span>
              <div className="space-y-1.5">
                {filteredEvents.map(ev => (
                  <button
                    key={ev.id}
                    onClick={() => {
                      onNavigateTab('events');
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/20 text-left transition-colors group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#1b4332] text-white flex flex-col items-center justify-center font-mono shrink-0 p-1">
                      <span className="text-[10px] leading-none uppercase text-[#c1ecd4]">Lễ hội</span>
                      <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="font-display font-semibold text-xs sm:text-sm text-[#012d1d] group-hover:text-[#a73918] truncate block transition-colors">
                        {ev.title}
                      </span>
                      <span className="text-[11px] text-[#717973] block truncate">
                        {ev.location} • {ev.date}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Products Category */}
          {normalizedQuery && filteredProducts.length > 0 && (
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#717973] font-bold block mb-2 px-2">
                Cửa Hàng Di Sản ({filteredProducts.length})
              </span>
              <div className="space-y-1.5">
                {filteredProducts.map(prod => (
                  <button
                    key={prod.id}
                    onClick={() => {
                      onNavigateTab('shop');
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl bg-white hover:bg-[#f1eedb] border border-[#c1c8c2]/20 text-left transition-colors group cursor-pointer"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-xs sm:text-sm text-[#012d1d] group-hover:text-[#a73918] truncate transition-colors">
                          {prod.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#012d1d] font-bold shrink-0">
                          {prod.price.toLocaleString('vi-VN')} ₫
                        </span>
                      </div>
                      <div className="text-[11px] text-[#717973] truncate">
                        {prod.origin} • {prod.subtitle}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredDestinations.length === 0 && filteredExperiences.length === 0 && filteredEvents.length === 0 && (!normalizedQuery || filteredProducts.length === 0) && (
            <div className="py-12 text-center text-[#717973] space-y-2">
              <span className="material-symbols-outlined text-[36px] text-[#c1c8c2]">travel_explore</span>
              <p className="text-sm font-medium">Không tìm thấy kết quả nào phù hợp với "{query}"</p>
              <p className="text-xs text-[#717973]">Thử tìm theo từ khóa như: Phong Nha, Tà Xùa, Huế, San hô, Balo Karst...</p>
            </div>
          )}

        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 bg-[#f1eedb] border-t border-[#c1c8c2]/30 flex items-center justify-between text-[11px] text-[#717973] font-mono">
          <div className="flex items-center gap-2">
            <span>Dùng phím <kbd className="px-1.5 py-0.5 bg-white rounded shadow-xs text-[10px]">Esc</kbd> để đóng</span>
          </div>
          <span className="text-[#a73918] font-bold">Cẩm Nang Du Lịch Di Sản Việt</span>
        </div>
      </div>
    </div>
  );
};
