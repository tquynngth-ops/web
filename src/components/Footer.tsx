import React, { useState } from 'react';
import { NavigationTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: NavigationTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="w-full bg-[#012d1d] text-[#c1c8c2] border-t border-[#1b4332] mt-auto">
      <div className="w-full max-w-[1440px] mx-auto px-margin pt-space-2xl pb-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl mb-space-2xl">
          
          {/* Brand & Sustainable Commitment */}
          <div className="lg:col-span-4 space-y-space-md">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#1b4332] text-[#c1ecd4] flex items-center justify-center p-1.5 shadow-sm">
                <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path clipRule="evenodd" d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z" fill="currentColor" fillRule="evenodd" />
                  <path clipRule="evenodd" d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z" fill="currentColor" fillRule="evenodd" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg text-white tracking-tight leading-none">
                  Cẩm Nang Du Lịch Di Sản Việt
                </span>
                <span className="font-mono text-[10px] text-[#ffdbd1] tracking-widest uppercase mt-0.5">
                  Tạp Chí &amp; Dữ Liệu Thực Địa Quốc Gia
                </span>
              </div>
            </div>

            <p className="font-body-md text-sm text-[#a5d0b9]/80 leading-relaxed max-w-sm">
              Nền tảng cẩm nang chuyên khảo và lưu trữ dữ liệu các di sản văn hóa, đỉnh non hùng vĩ và kỳ quan biển đảo Việt Nam. Xây dựng bởi cộng đồng nghiên cứu thực địa và lữ hành có trách nhiệm.
            </p>

            <div className="p-4 bg-[#1b4332]/60 rounded-xl border border-[#274e3d] space-y-1.5 max-w-sm">
              <div className="flex items-center gap-2 text-[#c1ecd4] font-medium text-xs uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">eco</span>
                <span>Cam kết Du lịch Bền vững (Leave No Trace)</span>
              </div>
              <p className="text-xs text-[#a5d0b9]/70 leading-relaxed">
                100% chuyến đi theo chuẩn Không Để Lại Dấu Vết và đóng góp vào quỹ bảo tồn sinh thái, văn hóa bản địa địa phương.
              </p>
            </div>
          </div>

          {/* Column 2: Địa điểm & Cung đường */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
              Khám Phá Di Sản
            </h4>
            <ul className="space-y-2.5 text-xs text-[#a5d0b9]/80">
              <li>
                <button onClick={() => setActiveTab('atlas')} className="hover:text-white transition-colors text-left">
                  Atlas 3 Trụ Cột Địa Lý
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('destinations')} className="hover:text-white transition-colors text-left">
                  Cố Đô Huế &amp; Hội An
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('destinations')} className="hover:text-white transition-colors text-left">
                  Đỉnh Fansipan 3.143m
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('destinations')} className="hover:text-white transition-colors text-left">
                  Cao Nguyên Đá Đồng Văn
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('destinations')} className="hover:text-white transition-colors text-left">
                  Vườn Quốc Gia Phong Nha
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('destinations')} className="hover:text-white transition-colors text-left">
                  Quần Đảo Côn Đảo &amp; Phú Quý
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trải nghiệm & Kế hoạch */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
              Trải Nghiệm &amp; Ký Sự
            </h4>
            <ul className="space-y-2.5 text-xs text-[#a5d0b9]/80">
              <li>
                <button onClick={() => setActiveTab('experiences')} className="hover:text-white transition-colors text-left">
                  Ẩm Thực Bếp Củi Vùng Cao
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('experiences')} className="hover:text-white transition-colors text-left">
                  Nghi Thức Lửa Pà Thẻn
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('experiences')} className="hover:text-white transition-colors text-left">
                  Thám Hiểm Sông Ngầm Tú Làn
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('magazine')} className="hover:text-white transition-colors text-left">
                  Bộ Sưu Tập Panorama 21:9
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('planner')} className="hover:text-white transition-colors text-left">
                  Lập Lịch Trình Tự Động
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('field-notebook')} className="hover:text-white transition-colors text-left">
                  Trạm Kiểm Lâm &amp; Cứu Hộ
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-white transition-colors text-left">
                  Cửa Hàng &amp; Thanh Toán
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Resources */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">
              Nhận Cẩm Nang Viễn Du
            </h4>
            <p className="text-xs text-[#a5d0b9]/80 leading-relaxed">
              Đăng ký bản tin hàng tuần để nhận bản đồ cung đường mới, tọa độ GPS ngoại tuyến và bài ký sự chuyên sâu.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Địa chỉ email của bạn..."
                  required
                  className="flex-1 px-3.5 py-2.5 bg-[#1b4332] text-white text-xs rounded-lg border border-[#274e3d] focus:outline-none focus:border-[#a5d0b9] placeholder:text-[#a5d0b9]/50"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer shadow-sm"
                >
                  Đăng ký
                </button>
              </div>
              {subscribed && (
                <div className="text-[11px] text-[#c1ecd4] font-medium flex items-center gap-1.5 animate-fadeIn">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Cảm ơn bạn! Chúng tôi đã gửi cẩm nang số về hòm thư của bạn.
                </div>
              )}
            </form>

            <div className="flex items-center gap-4 pt-2 text-[#a5d0b9]/70">
              <span className="text-xs">Theo dõi chúng tôi:</span>
              <button onClick={() => setActiveTab('field-notebook')} className="hover:text-white transition-colors" title="Bản đồ GIS">
                <span className="material-symbols-outlined text-[20px]">public</span>
              </button>
              <button onClick={() => setActiveTab('magazine')} className="hover:text-white transition-colors" title="Nhiếp ảnh di sản">
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              </button>
              <button onClick={() => setActiveTab('events')} className="hover:text-white transition-colors" title="Lễ hội &amp; Sự kiện">
                <span className="material-symbols-outlined text-[20px]">event</span>
              </button>
              <button onClick={() => setActiveTab('article')} className="hover:text-white transition-colors" title="Ký sự Cố Đô">
                <span className="material-symbols-outlined text-[20px]">auto_stories</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#1b4332] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#a5d0b9]/70">
          <div>
            © 2025 Cẩm Nang Du Lịch Di Sản Việt. Bản quyền đã được bảo lưu. Giấy phép Lữ hành Quốc tế số 01-928/TCDL.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Chính sách Bảo tồn</span>
            <span className="hover:text-white cursor-pointer transition-colors">Điều khoản Khai thác</span>
            <span className="hover:text-white cursor-pointer transition-colors">Quy chuẩn An toàn WGS84</span>
            <span className="hover:text-white cursor-pointer transition-colors">Liên hệ Ban Biên Tập</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
