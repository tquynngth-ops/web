import React, { useState } from 'react';
import { Destination } from '../types';

interface PermitModalProps {
  destination: Destination | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PermitModal: React.FC<PermitModalProps> = ({
  destination,
  isOpen,
  onClose
}) => {
  const [fullName, setFullName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [startDate, setStartDate] = useState('2025-05-10');
  const [teamSize, setTeamSize] = useState(4);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !destination) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      alert(`Đã gửi hồ sơ đăng ký cấp phép cho "${destination.name}" tới Ban Quản Lý & Trạm Kiểm Lâm địa phương. Mã hồ sơ: PERMIT-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg bg-[#fdfae7] rounded-2xl shadow-2xl border border-[#c1c8c2]/50 overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#c1c8c2]/30 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#a73918]">verified_user</span>
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#012d1d]">
                Đăng Ký Cấp Phép Thực Địa
              </h3>
              <span className="text-[11px] text-[#717973] font-mono">
                Khu Bảo Tồn &amp; Tọa Độ Nhạy Cảm Sinh Thái
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#717973] hover:bg-[#f1eedb] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div className="p-3 bg-white rounded-xl border border-[#c1c8c2]/30">
            <span className="text-[10px] font-mono text-[#a73918] font-bold uppercase block">
              Mục Tiêu Thám Hiểm
            </span>
            <h4 className="font-display font-bold text-sm text-[#012d1d]">
              {destination.name}
            </h4>
            <span className="text-xs text-[#717973] block mt-0.5">
              {destination.subtitle} • Tọa độ: {destination.coordinates.display}
            </span>
            <p className="text-[11px] text-[#a73918] font-medium mt-1">
              ⚠️ {destination.permitNote || 'Giới hạn số lượng khách nghiêm ngặt theo tuần.'}
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
                Họ và Tên Trưởng Đoàn (Người đại diện)
              </label>
              <input 
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ví dụ: Nguyễn Thế Quân"
                className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
                  Số CCCD / Hộ Chiếu
                </label>
                <input 
                  type="text"
                  required
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="00109..."
                  className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
                  Số Người Trong Đoàn
                </label>
                <input 
                  type="number"
                  min="1"
                  max="10"
                  required
                  value={teamSize}
                  onChange={(e) => setTeamSize(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1c1c11] mb-1">
                Ngày Bắt Đầu Chuyến Đi
              </label>
              <input 
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-white rounded-lg border border-[#c1c8c2]/40 text-xs text-[#1c1c11] focus:outline-none focus:border-[#012d1d]"
              />
            </div>
          </div>

          <div className="p-3 bg-[#f1eedb] rounded-xl text-xs text-[#414844] space-y-1">
            <span className="font-bold text-[#012d1d] block">Cam Kết Không Dấu Vết (LNT):</span>
            <p className="text-[11px] leading-relaxed">
              Tôi cam kết mang toàn bộ rác thải ra khỏi khu bảo tồn, không bẻ cành hái cây hoang dã, không đốt lửa ngoài vùng quy định và tuân thủ mệnh lệnh của lực lượng kiểm lâm phụ trách.
            </p>
          </div>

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
              className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-75"
            >
              {submitted ? (
                <>
                  <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                  <span>Đang gửi hồ sơ...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">send</span>
                  <span>Gửi Đăng Ký Cấp Phép</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
