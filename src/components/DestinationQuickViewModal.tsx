import React from 'react';
import { Destination } from '../types';

interface DestinationQuickViewModalProps {
  destination: Destination | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (destination: Destination) => void;
  onPlanTripWithDestination: (destination: Destination) => void;
  onViewDeepDiveStory: () => void;
}

export const DestinationQuickViewModal: React.FC<DestinationQuickViewModalProps> = ({
  destination,
  isOpen,
  onClose,
  isSaved,
  onToggleSave,
  onPlanTripWithDestination,
  onViewDeepDiveStory
}) => {
  if (!isOpen || !destination) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#fdfae7] rounded-3xl shadow-2xl border border-[#c1c8c2]/50 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Image Header */}
        <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#012d1d]">
          <img 
            src={destination.image} 
            alt={destination.name}
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d] via-[#012d1d]/40 to-transparent"></div>
          
          {/* Top action pills */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/90 text-[#012d1d] shadow-sm">
              {destination.conservationStatus}
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Bottom Title on Image */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-xs font-mono text-[#c1ecd4] uppercase tracking-wider block">
              {destination.subtitle} • Tọa độ: {destination.coordinates.display}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mt-0.5">
              {destination.name}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1 no-scrollbar">
          
          {/* Telemetry Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 bg-white rounded-xl border border-[#c1c8c2]/30 text-xs font-mono">
            <div>
              <span className="text-[#717973] block text-[10px] uppercase">Mùa đẹp nhất</span>
              <strong className="text-[#012d1d] text-xs font-sans">{destination.season}</strong>
            </div>
            <div>
              <span className="text-[#717973] block text-[10px] uppercase">Độ khó</span>
              <strong className="text-[#a73918] text-xs font-sans">{destination.difficulty}</strong>
            </div>
            <div>
              <span className="text-[#717973] block text-[10px] uppercase">Thời lượng gợi ý</span>
              <strong className="text-[#012d1d] text-xs font-sans">{destination.duration}</strong>
            </div>
            <div>
              <span className="text-[#717973] block text-[10px] uppercase">Đánh giá thực địa</span>
              <strong className="text-[#012d1d] text-xs font-sans">★ {destination.rating} ({destination.reviewCount || 100}+)</strong>
            </div>
          </div>

          {/* Description */}
          <div>
            <span className="font-display font-bold text-xs uppercase tracking-wider text-[#717973] block mb-1">
              Dẫn Giải Chuyên Khảo
            </span>
            <p className="text-sm text-[#414844] leading-relaxed">
              {destination.description}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <span className="font-display font-bold text-xs uppercase tracking-wider text-[#717973] block mb-2">
              Điểm Nhấn Thực Địa &amp; Khám Phá
            </span>
            <div className="flex flex-wrap gap-1.5">
              {destination.features.map((feat, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-[#f1eedb] text-xs text-[#012d1d] font-medium border border-[#c1c8c2]/30 flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px] text-[#a73918]">check_circle</span>
                  {feat}
                </span>
              ))}
            </div>
          </div>

          {/* Environmental note */}
          <div className="p-3 bg-[#eaf0ee] rounded-xl border border-[#d5e1dc] flex items-start gap-2.5 text-xs text-[#1b4332]">
            <span className="material-symbols-outlined text-[18px] text-[#3f6653] shrink-0 mt-0.5">eco</span>
            <p className="leading-snug">
              Tuân thủ chuẩn bảo vệ di sản quốc gia. Khi thám hiểm tại {destination.name}, hãy tuân thủ nguyên tắc Không Để Lại Dấu Vết và sử dụng bình chứa nước cá nhân.
            </p>
          </div>

        </div>

        {/* Action Buttons Footer */}
        <div className="p-4 sm:p-5 bg-white border-t border-[#c1c8c2]/30 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onToggleSave(destination)}
            className={`px-4 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              isSaved 
                ? 'bg-[#a73918] text-white border-[#a73918]' 
                : 'bg-[#f1eedb] text-[#012d1d] border-[#c1c8c2]/40 hover:bg-[#ece9d6]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isSaved ? 'bookmark_added' : 'bookmark_add'}
            </span>
            <span>{isSaved ? 'Đã Lưu Vào Hồ Sơ' : 'Lưu Vào Hồ Sơ'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onViewDeepDiveStory();
                onClose();
              }}
              className="px-4 py-2.5 bg-[#f1eedb] hover:bg-[#ece9d6] text-[#012d1d] text-xs font-semibold rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">auto_stories</span>
              <span>Đọc Ký Sự</span>
            </button>
            <button
              onClick={() => {
                onPlanTripWithDestination(destination);
                onClose();
              }}
              className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">route</span>
              <span>Lập Lịch Trình</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
