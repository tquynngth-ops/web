import React, { useState } from 'react';
import { ExperienceItem } from '../types';

interface BookingModalProps {
  experience: ExperienceItem | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (bookingDetails: { date: string; guests: number; notes: string }) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  experience,
  isOpen,
  onClose,
  onConfirm
}) => {
  const [date, setDate] = useState('2025-04-15');
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !experience) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onConfirm({ date, guests, notes });
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  const totalPrice = experience.price * guests;

  return (
    <div className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#fdfae7] rounded-2xl shadow-2xl border border-[#c1c8c2]/50 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#c1c8c2]/30 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#a73918]">bookmark_add</span>
            <h3 className="font-display font-bold text-base sm:text-lg text-[#012d1d]">
              Thêm Vào Kế Hoạch Viễn Du
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#717973] hover:bg-[#f1eedb] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div className="p-3 bg-white rounded-xl border border-[#c1c8c2]/30 flex items-center gap-3">
            <img 
              src={experience.image} 
              alt={experience.title}
              className="w-16 h-16 rounded-lg object-cover shrink-0" 
            />
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-[#a73918] font-bold block">
                {experience.location} • {experience.duration}
              </span>
              <h4 className="font-display font-bold text-xs sm:text-sm text-[#012d1d] truncate">
                {experience.title}
              </h4>
              <span className="text-xs text-[#012d1d] font-bold block mt-0.5">
                {experience.price.toLocaleString('vi-VN')} ₫ / khách
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
                Ngày Khởi Hành Dự Kiến
              </label>
              <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
                Số Lượng Khách
              </label>
              <input 
                type="number"
                min="1"
                max="15"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                required
                className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
              Ghi Chú Đặc Thù (Chế độ ăn chay, dị ứng, trang thiết bị)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ví dụ: Cần người dẫn đường bản địa, không ăn được hải sản, cần thuê gậy leo núi..."
              className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d] resize-none"
            />
          </div>

          {/* Pricing Summary */}
          <div className="p-3 bg-[#f1eedb] rounded-xl flex items-center justify-between text-xs">
            <div>
              <span className="text-[#717973] block">Tạm tính ({guests} khách):</span>
              <span className="font-display font-bold text-base text-[#a73918]">
                {totalPrice.toLocaleString('vi-VN')} ₫
              </span>
            </div>
            <div className="text-right text-[11px] text-[#717973]">
              <span>Đã gồm bảo hiểm &amp; thuế</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#717973] hover:text-[#1c1c11] rounded-lg transition-colors cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitted}
              className="px-5 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-75"
            >
              {submitted ? (
                <>
                  <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                  <span>Đang thêm vào lịch trình...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">check</span>
                  <span>Xác Nhận Đưa Vào Lịch Trình</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
