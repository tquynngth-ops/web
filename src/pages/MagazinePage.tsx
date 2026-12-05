import React, { useState } from 'react';
import { PANORAMA_SHOWCASES } from '../data/mockData';
import { NavigationTab } from '../types';

interface MagazinePageProps {
  onNavigateTab: (tab: NavigationTab) => void;
  onSelectStory: (storyId: string) => void;
}

export const MagazinePage: React.FC<MagazinePageProps> = ({
  onNavigateTab,
  onSelectStory
}) => {
  const [selectedPano, setSelectedPano] = useState(PANORAMA_SHOWCASES[0]);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [fullScreenPano, setFullScreenPano] = useState(false);
  const [downloading4k, setDownloading4k] = useState(false);

  const handleDownload4k = (title: string) => {
    setDownloading4k(true);
    setTimeout(() => {
      setDownloading4k(false);
      alert(`Đang tải ảnh Panorama độ phân giải cao 300DPI cho tác phẩm "${title}"...`);
    }, 1000);
  };

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. EDITORIAL HEADER INTRO */}
      <section className="relative w-full bg-[#f7f4e1] py-12 px-margin border-b border-[#c1c8c2]/30">
        <div className="max-w-[1440px] mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#717973] font-mono">
              <span className="hover:text-[#012d1d] cursor-pointer" onClick={() => onNavigateTab('home')}>Trang chủ</span>
              <span>/</span>
              <span className="text-[#012d1d] font-bold">Toàn Thư Ký Sự &amp; Nhiếp Ảnh Di Sản</span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-[#e6e3d0] px-3 py-1 rounded-full font-mono text-[11px] text-[#414844] uppercase tracking-wider font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#a73918]"></span>
              <span>Ấn Bản Ký Sự Kỳ IV • Mùa Thu 2025</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-[#a73918] font-mono text-xs uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-[18px]">menu_book</span>
                <span>Chuyên Đề Khảo Sát Địa Lý &amp; Văn Hóa Độc Bản</span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#012d1d] tracking-tight leading-tight">
                Danh Mục Toàn Thư Di Sản &amp; Kỳ Quan Việt Nam
              </h1>
              <p className="text-sm sm:text-base text-[#414844] max-w-2xl leading-relaxed">
                Mỗi tọa độ là một tầng địa chất văn hóa, nơi những tay máy kỳ cựu và nhà khảo sát ghi chép về hơi thở sông núi, nhịp đập làng nghề và vẻ đẹp vĩnh cửu của non sông Việt Nam qua lăng kính nhiếp ảnh ký sự.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-[#c1c8c2]/40 shadow-xs flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#012d1d] text-white flex items-center justify-center font-display font-bold text-xl shrink-0">
                38+
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#a73918] font-bold block">
                  Chuẩn Lưu Trữ Quốc Gia
                </span>
                <h4 className="font-display font-bold text-sm text-[#012d1d] leading-tight mt-0.5">
                  Di Sản UNESCO &amp; Thắng Cảnh Huyền Thoại
                </h4>
                <span className="text-[11px] text-[#717973] block mt-1">
                  Biên tập bởi Hội Đồng Nhiếp Ảnh Di Sản
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BỘ SƯU TẬP PANORAMA KHỔ RỘNG 21:9 & 32:9 */}
      <section className="w-full py-16 bg-[#f1eedb] border-b border-[#c1c8c2]/30" id="tuyen-tap-panorama">
        <div className="max-w-[1440px] mx-auto px-margin space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[#a73918] font-mono text-xs uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-[18px]">panorama</span>
                <span>Phân Khu Nhiếp Ảnh Khổ Lớn • Masterpiece Series</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d] tracking-tight">
                Tuyển Tập Panorama Khổ Rộng: Kỳ Quan Non Sông Thu Trọn Tầm Mắt
              </h2>
              <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
                Những góc máy điện ảnh siêu rộng tỷ lệ 21:9 &amp; 32:9 ghép từ hàng chục tấm RAW độ phân giải hàng trăm Megapixel, mở ra trường nhìn bao la không giới hạn.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="px-3 py-1 bg-[#012d1d] text-white rounded-full font-bold uppercase">
                Góc Rộng Điện Ảnh 21:9
              </span>
              <span className="px-3 py-1 bg-white text-[#012d1d] rounded-full font-bold border border-[#c1c8c2]/30">
                Chuẩn Triển Lãm 300DPI
              </span>
            </div>
          </div>

          {/* Interactive Hero Panorama Frame */}
          <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-[#c1c8c2]/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#c1c8c2]/30">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#a73918]"></span>
                <span className="font-display font-bold text-sm sm:text-base text-[#012d1d]">
                  {selectedPano.title}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-[#f1eedb] rounded text-[11px] font-mono text-[#717973]">
                  {selectedPano.subtitle}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFullScreenPano(!fullScreenPano)}
                  className="px-3 py-1.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">fullscreen</span>
                  <span>{fullScreenPano ? 'Thu nhỏ' : 'Toàn màn hình'}</span>
                </button>
                <button
                  onClick={() => handleDownload4k(selectedPano.title)}
                  disabled={downloading4k}
                  className="px-3 py-1.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-75"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>{downloading4k ? 'Đang tải...' : 'Tải File Gốc 4K'}</span>
                </button>
              </div>
            </div>

            {/* 21:9 Master Frame with Interactive POI Hotspots */}
            <div className={`relative w-full rounded-2xl overflow-hidden bg-[#012d1d] aspect-[21/9] sm:aspect-[21/8] group shadow-inner transition-all duration-300 ${
              fullScreenPano ? 'fixed inset-4 z-50 aspect-auto h-[90vh]' : ''
            }`}>
              <img 
                src={selectedPano.image} 
                alt={selectedPano.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/85 via-transparent to-black/20 pointer-events-none"></div>

              {/* Hotspots */}
              {selectedPano.hotspots.map((hs) => (
                <div 
                  key={hs.id}
                  className="absolute z-10"
                  style={{ top: hs.y, left: hs.x, transform: 'translate(-50%, -50%)' }}
                >
                  <div 
                    className="relative cursor-pointer group/hs"
                    onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
                  >
                    <span className="flex h-7 w-7 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a73918] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-7 w-7 bg-[#a73918] text-white items-center justify-center font-bold text-xs shadow-md">
                        {hs.id}
                      </span>
                    </span>

                    {/* Popover */}
                    <div className={`absolute left-1/2 -translate-x-1/2 bottom-9 z-20 ${
                      activeHotspot === hs.id ? 'flex' : 'hidden group-hover/hs:flex'
                    } flex-col bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-xl text-[#012d1d] whitespace-nowrap border border-[#c1c8c2]/40 animate-fadeIn`}>
                      <span className="font-display font-bold text-xs text-[#a73918]">{hs.title}</span>
                      <span className="text-[11px] text-[#414844]">{hs.desc}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Overlay Meta Specs */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between text-white text-xs gap-3 font-mono">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="flex items-center gap-1 opacity-90">
                    <span className="material-symbols-outlined text-[16px] text-[#ffdbd1]">photo_camera</span>
                    <span>{selectedPano.camera}</span>
                  </span>
                  <span className="hidden sm:flex items-center gap-1 opacity-90">
                    <span className="material-symbols-outlined text-[16px] text-[#ffdbd1]">tune</span>
                    <span>{selectedPano.exif}</span>
                  </span>
                  <span className="flex items-center gap-1 opacity-90">
                    <span className="material-symbols-outlined text-[16px] text-[#ffdbd1]">pin_drop</span>
                    <span>{selectedPano.coordinates}</span>
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[#012d1d] font-bold text-[11px]">
                  <span>Nhấp số tròn để xem tọa độ chi tiết</span>
                </div>
              </div>
            </div>

            {/* Selector Thumbnails for other Panoramas */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs font-mono font-bold text-[#717973] uppercase">Đổi tác phẩm:</span>
              {PANORAMA_SHOWCASES.map(p => (
                <button
                  key={p.id}
                  onClick={() => { setSelectedPano(p); setActiveHotspot(null); }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedPano.id === p.id
                      ? 'bg-[#012d1d] text-white shadow-xs'
                      : 'bg-[#f1eedb] text-[#414844] hover:bg-[#e6e3d0]'
                  }`}
                >
                  {p.title.split('&')[0]}
                </button>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 3. EDITOR'S CHOICE PHOTO ESSAYS */}
      <section className="w-full py-16 bg-[#fdfae7]">
        <div className="max-w-[1440px] mx-auto px-margin space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#a73918] font-mono text-xs uppercase tracking-wider font-bold">
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
                <span>Tuyển Tập Trang Đôi • Ký Sự Dài Hơi</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#012d1d] tracking-tight">
                Chuyên Đề Ảnh: Tinh Hoa Đất Trời &amp; Con Người
              </h2>
              <p className="text-xs sm:text-sm text-[#414844] leading-relaxed">
                Bộ ba ký sự dài hơi với sự tham gia của các nghệ sĩ nhiếp ảnh phong cảnh hàng đầu, phản ánh độ tương phản ánh sáng và cảm xúc thuần khiết nhất.
              </p>
            </div>
            <button
              onClick={() => onSelectStory('co-do-hue-tram-mac')}
              className="px-4 py-2 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-[18px]">auto_stories</span>
              <span>Đọc Bản Ký Sự Cố Đô Huế</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Lead Story: Đồng Văn (7 cols) */}
            <article className="lg:col-span-7 bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col border border-[#c1c8c2]/30 group">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#012d1d]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi1qar6bqbelXh37imzjpFWtau24sr18TTF59uCOek-hFH1JOD_QUIimhblizXrpV-lOUwHZPDyR5QZCfCckiBMbif_6zhMcD8WPhwCcyBaIJw45qjvFU1RssxFQzQUhHo-U5G83muPHCF02Uq24hpv2-FFbfL1jzMpmZPSzlDvXzYGCup5_wRWGUhzPLufTPxQSnsed-DiF23HkiIDKbhi34tjl8fsMTsePHrmG806zhO9etNbTj3"
                  alt="Cao Nguyên Đá Đồng Văn"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/85 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#012d1d] text-white text-xs font-mono font-bold rounded-full">
                    Công Viên Địa Chất UNESCO
                  </span>
                  <span className="px-3 py-1 bg-white/90 text-[#012d1d] text-xs font-bold rounded-full">
                    Hà Giang • Kỳ Quan Đá
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-mono text-[#c1ecd4]">Carl Zeiss 24-70mm • ISO 100 • F/8</span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mt-1">
                    Cao Nguyên Đá Đồng Văn: Khi Thời Gian Hóa Thạch Giữa Tầng Mây Cực Bắc
                  </h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-sm text-[#414844] leading-relaxed line-clamp-3">
                  Đứng trên đỉnh Mã Pí Lèng nhìn xuống dòng Nho Quế màu ngọc bích phẳng lặng, mới thấu được sự hùng vĩ trập trùng của địa mạo karst hình thành từ hàng trăm triệu năm trước. Từng bậc thang đá, từng vạt ngô gieo vào hốc đá chính là bản trường ca kiên cường giữa thiên nhiên khắc nghiệt.
                </p>
                <div className="pt-3 border-t border-[#c1c8c2]/20 flex items-center justify-between text-xs">
                  <span className="text-[#717973] font-mono">Tác giả: Đặng Tuấn Sơn • Mùa chụp: Th10 - Th12</span>
                  <button 
                    onClick={() => onSelectStory('co-do-hue-tram-mac')}
                    className="font-bold text-[#a73918] hover:underline flex items-center gap-0.5 cursor-pointer"
                  >
                    Đọc ký sự <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </article>

            {/* Side 2 Stories (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              <article className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all border border-[#c1c8c2]/30 p-4 flex flex-col sm:flex-row gap-4 group">
                <div className="sm:w-44 h-36 rounded-2xl overflow-hidden bg-[#012d1d] shrink-0 relative">
                  <img 
                    src="https://lh3.googleusercontent.com/aida/AEtjO1WCyWDIbIqJmHkisxxOniYtlsXTZDvhGHv60TC1mqd-JaJLJt6h4Px1RIDqT-8mzMfsiYJgqABhv0GL_vFNMKRL-tGbjNLsAWqtSyDYZv8x6_XnBEYFmRkgw2KqLgXYhZVcJF4gFl2CTZxQwFbUDLC-1jMKPDyi-Uzg7YdqdRU5D_6N4c8BzdZbFRcCRrCH_F9j1qK6DzTEnHrGu_bcYqgRcw4YLKFbSBHLlc0tQM7exlV0y8ISBFSGUw"
                    alt="Tràng An Ninh Bình"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#012d1d] text-white text-[10px] font-bold rounded">
                    UNESCO Kép
                  </span>
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[11px] font-mono text-[#a73918] font-bold uppercase">Ninh Bình • Tràng An</span>
                    <h4 className="font-display font-bold text-sm text-[#012d1d] group-hover:text-[#a73918] transition-colors mt-0.5 leading-snug">
                      Âm Vang Cố Đô Giữa Thung Nước Trầm Mặc
                    </h4>
                    <p className="text-xs text-[#717973] mt-1 line-clamp-2">
                      Quần thể di sản kép đầu tiên của Đông Nam Á với hệ sinh thái hang động ngập nước và những ngôi đền cổ giấu mình.
                    </p>
                  </div>
                  <div className="pt-2 flex justify-between items-center text-xs">
                    <span className="text-[11px] text-[#717973] font-mono">2 Ngày 1 Đêm</span>
                    <button onClick={() => onSelectStory('co-do-hue-tram-mac')} className="text-[#012d1d] font-bold hover:underline">
                      Xem ảnh →
                    </button>
                  </div>
                </div>
              </article>

              <article className="bg-white rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all border border-[#c1c8c2]/30 p-4 flex flex-col sm:flex-row gap-4 group">
                <div className="sm:w-44 h-36 rounded-2xl overflow-hidden bg-[#012d1d] shrink-0 relative">
                  <img 
                    src="https://lh3.googleusercontent.com/aida/AEtjO1WVMugBLNplzOTIqM_c4VRO2AABZ7PidhYOLKlX-0MhAvRU6s6iKR9AieDqB5f4R8V1Sxa0hkIKxK1iLLR0TlzZiU8Zq8WFfdKUzTAGck6cK57Y3UKrdX225SH_6zJ8XNh7r5I8GKBbOOXGkEvtMFzyRdVD0AMsy0qygtQjuTL4Diguj8zLfJAlxuRrflH_LwUNqgg_dJ26-ENFqtgmfoFSpzhXefzIvORgBYIj6bFJIiLu0fBWxcQMwQ"
                    alt="Phố cổ Hội An"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#a73918] text-white text-[10px] font-bold rounded">
                    Ký Ức Đô Thị Cổ
                  </span>
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[11px] font-mono text-[#a73918] font-bold uppercase">Quảng Nam • Hội An</span>
                    <h4 className="font-display font-bold text-sm text-[#012d1d] group-hover:text-[#a73918] transition-colors mt-0.5 leading-snug">
                      Đêm Rằm Sông Hoài: Sắc Vàng Rêu Phong Vắt Qua Thế Kỷ
                    </h4>
                    <p className="text-xs text-[#717973] mt-1 line-clamp-2">
                      Thương cảng quốc tế thế kỷ XVII với kiến trúc gỗ truyền thống và nhịp sống chậm rãi đặc trưng miền Trung.
                    </p>
                  </div>
                  <div className="pt-2 flex justify-between items-center text-xs">
                    <span className="text-[11px] text-[#717973] font-mono">Chùa Cầu &amp; Lồng Đèn</span>
                    <button onClick={() => onSelectStory('co-do-hue-tram-mac')} className="text-[#012d1d] font-bold hover:underline">
                      Xem ảnh →
                    </button>
                  </div>
                </div>
              </article>

            </div>

          </div>

        </div>
      </section>

      {/* 4. DIGITAL MAGAZINE DOWNLOAD BANNER */}
      <section className="w-full bg-[#012d1d] text-white py-16 px-margin">
        <div className="max-w-[1440px] mx-auto rounded-3xl bg-[#1b4332] p-8 sm:p-12 border border-[#c1ecd4]/20 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="px-3 py-1 bg-[#a73918] text-white text-xs font-mono font-bold rounded-full uppercase tracking-wider">
              Ấn Bản Sưu Tầm 2025
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Tải Tuyển Tập Ký Sự &amp; Toàn Thư Nhiếp Ảnh Di Sản (PDF 300DPI)
            </h3>
            <p className="text-xs sm:text-sm text-[#86af99] leading-relaxed">
              Trọn bộ 120 trang in kỹ thuật số giới thiệu 63 cung đường thực địa, thông số khẩu độ/tốc độ/ISO thực tế và cẩm nang văn hóa ứng xử với cộng đồng bản địa.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => alert('Đang tạo file tải xuống "Tạp Chí Nhiếp Ảnh & Ký Sự Di Sản Việt 2025.pdf"...')}
              className="w-full sm:w-auto px-6 py-3 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold text-xs sm:text-sm rounded-xl transition-all shadow-md cursor-pointer text-center"
            >
              Tải Bản PDF Photobook
            </button>
            <button
              onClick={() => onSelectStory('co-do-hue-tram-mac')}
              className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-display font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer text-center"
            >
              Xem Ký Sự Chi Tiết
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
