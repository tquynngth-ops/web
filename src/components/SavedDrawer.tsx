import React from 'react';
import { Destination, ExperienceItem, NavigationTab } from '../types';

interface SavedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedDestinations: Destination[];
  savedExperiences: ExperienceItem[];
  onRemoveDestination: (id: string) => void;
  onRemoveExperience: (id: string) => void;
  onSelectDestination: (id: string) => void;
  onSelectExperience: (id: string) => void;
  onNavigateTab: (tab: NavigationTab) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  isOpen,
  onClose,
  savedDestinations,
  savedExperiences,
  onRemoveDestination,
  onRemoveExperience,
  onSelectDestination,
  onSelectExperience,
  onNavigateTab
}) => {
  if (!isOpen) return null;

  const totalCount = savedDestinations.length + savedExperiences.length;

  return (
    <div className="fixed inset-0 z-50 bg-[#313124]/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-[#fdfae7] h-full shadow-2xl border-l border-[#c1c8c2]/40 flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#c1c8c2]/30 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#1b4332] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">bookmark</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-[#012d1d]">
                Hồ Sơ Viễn Du Đã Lưu
              </h3>
              <span className="text-xs text-[#717973] font-medium">
                {totalCount} mục đang được lưu trữ trong phiên
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#f1eedb] text-[#717973] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Saved Content List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 no-scrollbar">
          {totalCount === 0 ? (
            <div className="py-20 text-center text-[#717973] space-y-3">
              <span className="material-symbols-outlined text-[48px] text-[#c1c8c2]">bookmark_border</span>
              <p className="font-display font-semibold text-sm text-[#012d1d]">
                Chưa có địa điểm hay trải nghiệm nào được lưu
              </p>
              <p className="text-xs text-[#717973] max-w-xs mx-auto">
                Nhấn vào nút "Lưu vào hồ sơ" hoặc "Bookmark" ở bất kỳ thẻ di sản nào để theo dõi và chuẩn bị cho chuyến đi.
              </p>
              <button
                onClick={() => { onNavigateTab('atlas'); onClose(); }}
                className="mt-2 px-4 py-2 bg-[#012d1d] text-white text-xs font-semibold rounded-lg hover:bg-[#1b4332] transition-colors"
              >
                Khám phá Atlas Di Sản
              </button>
            </div>
          ) : (
            <>
              {/* Saved Destinations */}
              {savedDestinations.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#717973] font-bold">
                    <span>Địa danh &amp; Tọa độ ({savedDestinations.length})</span>
                  </div>
                  <div className="space-y-2">
                    {savedDestinations.map(d => (
                      <div 
                        key={d.id}
                        className="p-2.5 rounded-xl bg-white border border-[#c1c8c2]/30 flex items-center justify-between gap-3 shadow-xs hover:border-[#a73918] transition-all"
                      >
                        <div 
                          className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer"
                          onClick={() => { onSelectDestination(d.id); onClose(); }}
                        >
                          <img 
                            src={d.image} 
                            alt={d.name} 
                            className="w-12 h-12 rounded-lg object-cover shrink-0" 
                          />
                          <div className="min-w-0">
                            <h4 className="font-display font-bold text-xs text-[#012d1d] truncate hover:text-[#a73918] transition-colors">
                              {d.name}
                            </h4>
                            <span className="text-[11px] text-[#717973] block truncate">
                              {d.subtitle} • {d.duration}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveDestination(d.id)}
                          className="p-1.5 text-[#717973] hover:text-[#a73918] rounded-md transition-colors"
                          title="Bỏ lưu"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Saved Experiences */}
              {savedExperiences.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#717973] font-bold">
                    <span>Trải nghiệm hoạt động ({savedExperiences.length})</span>
                  </div>
                  <div className="space-y-2">
                    {savedExperiences.map(exp => (
                      <div 
                        key={exp.id}
                        className="p-2.5 rounded-xl bg-white border border-[#c1c8c2]/30 flex items-center justify-between gap-3 shadow-xs hover:border-[#a73918] transition-all"
                      >
                        <div 
                          className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer"
                          onClick={() => { onSelectExperience(exp.id); onClose(); }}
                        >
                          <img 
                            src={exp.image} 
                            alt={exp.title} 
                            className="w-12 h-12 rounded-lg object-cover shrink-0" 
                          />
                          <div className="min-w-0">
                            <h4 className="font-display font-bold text-xs text-[#012d1d] truncate hover:text-[#a73918] transition-colors">
                              {exp.title}
                            </h4>
                            <span className="text-[11px] text-[#a73918] font-bold block">
                              {exp.price.toLocaleString('vi-VN')} ₫ • {exp.duration}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveExperience(exp.id)}
                          className="p-1.5 text-[#717973] hover:text-[#a73918] rounded-md transition-colors"
                          title="Bỏ lưu"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Drawer Bottom Actions */}
        {totalCount > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#c1c8c2]/30 bg-white space-y-2">
            <button
              onClick={() => {
                onNavigateTab('planner');
                onClose();
              }}
              className="w-full py-2.5 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold text-xs sm:text-sm rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_add_on</span>
              <span>Đưa tất cả vào Lịch Trình</span>
            </button>
            <p className="text-[11px] text-[#717973] text-center font-mono">
              Dữ liệu được lưu trong bộ nhớ trình duyệt cho đến khi kết thúc phiên.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
