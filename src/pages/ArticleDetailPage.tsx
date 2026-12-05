import React, { useState, useEffect } from 'react';
import { FEATURED_ARTICLE } from '../data/mockData';
import { NavigationTab } from '../types';

interface ArticleDetailPageProps {
  onNavigateTab: (tab: NavigationTab) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  onNavigateTab,
  isBookmarked,
  onToggleBookmark
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [likes, setLikes] = useState(348);
  const [hasLiked, setHasLiked] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentSubmitted, setCommentSubmitted] = useState(false);

  // Scroll listener for reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleLike = () => {
    if (hasLiked) {
      setLikes(prev => prev - 1);
      setHasLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setCommentSubmitted(true);
    setTimeout(() => {
      setCommentText('');
      setCommentSubmitted(false);
    }, 3500);
  };

  const story = FEATURED_ARTICLE;

  return (
    <div className="flex flex-col w-full">
      
      {/* 1. STICKY READING PROGRESS BAR (Positioned just under fixed header) */}
      <div className="fixed top-20 left-0 right-0 z-40 h-1 bg-[#ece9d6]">
        <div 
          className="h-full bg-[#a73918] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* 2. ARTICLE METADATA TRACK */}
      <section className="w-full max-w-[1440px] mx-auto px-margin pt-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#717973] font-mono border-b border-[#c1c8c2]/30 pb-3">
          <nav className="flex items-center gap-2 flex-wrap">
            <button onClick={() => onNavigateTab('magazine')} className="hover:text-[#012d1d] transition-colors">
              Tạp Chí Ký Sự
            </button>
            <span>/</span>
            <span className="text-[#a73918] font-bold">{story.chapter}</span>
            <span>/</span>
            <span className="text-[#012d1d]">Ký sự số 04</span>
          </nav>
          
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full bg-[#f1eedb] text-[#012d1d] font-bold uppercase tracking-wider">
              {story.unescoTag}
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px]">schedule</span>
              {story.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL HERO / COVER SPREAD */}
      <section className="w-full max-w-[1440px] mx-auto px-margin mb-12">
        <div className="relative w-full rounded-3xl overflow-hidden bg-[#012d1d] text-white shadow-xl min-h-[540px] lg:min-h-[620px] flex flex-col justify-end">
          <img 
            src={story.coverImage} 
            alt={story.title}
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d] via-[#012d1d]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#012d1d]/80 via-transparent to-[#012d1d]/30"></div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-4xl space-y-4">
            
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#ffdbd1]">
              <span className="px-2.5 py-1 bg-[#a73918] text-white rounded-full font-bold">
                Ký sự chuyên sâu
              </span>
              <span>Ấn phẩm Đặc biệt Mùa Hạ 2025</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-[#c1ecd4]">
                <span className="material-symbols-outlined text-[15px]">location_on</span>
                Thành phố Huế, Thừa Thiên Huế
              </span>
            </div>

            <h1 className="font-serif-story font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              {story.title}
            </h1>

            <p className="font-serif-story italic text-sm sm:text-base lg:text-lg text-[#f4f1de]/90 max-w-2xl leading-relaxed">
              {story.subtitle}
            </p>

            {/* Byline & Floating Actions */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/20">
              <div className="flex items-center gap-3">
                <img 
                  src={story.authorAvatar} 
                  alt={story.author}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#c1ecd4]" 
                />
                <div>
                  <div className="font-display font-bold text-sm text-white">
                    {story.author}
                  </div>
                  <div className="text-xs text-[#86af99]">
                    Ảnh thực địa tháng 04/2025 • Trung tâm BTDT Cố Đô
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onToggleBookmark}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer ${
                    isBookmarked 
                      ? 'bg-[#a73918] text-white shadow-sm' 
                      : 'bg-white/20 hover:bg-white/30 text-white'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {isBookmarked ? 'bookmark_added' : 'bookmark_border'}
                  </span>
                  <span>{isBookmarked ? 'Đã Lưu Bài Viết' : 'Lưu Ký Sự'}</span>
                </button>

                <button
                  onClick={() => alert('Đang xuất bản PDF Photobook độ phân giải cao cho "Cố Đô Huế: Trầm Mặc Dưới Rêu Phong"...')}
                  className="px-4 py-2 rounded-xl bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                  <span>Tải Bản Photobook</span>
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    alert('Đã sao chép liên kết bài ký sự vào bộ nhớ tạm!');
                  }}
                  className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
                  title="Chia sẻ liên kết"
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. MAIN EDITORIAL CONTENT & ASYMMETRICAL FIELD NOTEBOOK */}
      <div className="w-full max-w-[1440px] mx-auto px-margin grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Article Body (8 cols) */}
        <article className="lg:col-span-8 space-y-12">
          
          {/* Prologue with Drop-Cap */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-[#a73918] font-mono text-xs uppercase tracking-wider font-bold">
              <span className="w-6 h-[2px] bg-[#a73918] inline-block"></span>
              Lời Tựa Mở Đầu
            </div>

            <p className="text-base sm:text-lg text-[#1c1c11] leading-relaxed text-justify">
              <span className="float-left text-5xl font-serif-story font-bold text-[#012d1d] leading-none pr-3 pt-1">
                H
              </span>
              uế không dành cho những bước chân vội vã. Những giọt mưa bụi lất phất phủ lên thành quách trăm năm, biến rêu phong thành màu thời gian hữu hình. Người ta đến Huế không chỉ để xem một cung điện bằng gỗ lim thếp vàng hay bờ lũy đá ong sừng sững, mà là để nghe một nhịp thở trầm lắng lắng đọng tự ngàn xưa. Dọc theo con sông Hương - dải lụa mềm vắt ngang kinh kỳ, mỗi khúc quanh đều mang trong mình một huyền thoại, mỗi bến nước đều âm vang câu ca dao ngọt ngào xao xuyến.
            </p>

            {/* Poetic Pull Quote */}
            <div className="my-8 p-6 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs relative overflow-hidden">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#a73918] text-[36px] select-none opacity-80 shrink-0">
                  format_quote
                </span>
                <div className="space-y-2">
                  <p className="font-serif-story italic text-base sm:text-xl text-[#012d1d] leading-snug">
                    "{story.pullQuote}"
                  </p>
                  <div className="font-mono text-xs text-[#717973] uppercase tracking-wider">
                    — {story.pullQuoteSource}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Render Sections */}
          {story.sections.map((sec, sIdx) => (
            <section key={sIdx} className="space-y-6">
              <div className="space-y-1 border-b border-[#c1c8c2]/20 pb-3">
                <span className="text-[#a73918] font-mono text-xs uppercase tracking-widest font-bold">
                  {sec.subheading}
                </span>
                <h2 className="font-serif-story font-bold text-2xl sm:text-3xl text-[#012d1d]">
                  {sec.title}
                </h2>
              </div>

              {sec.content.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-[#1c1c11] leading-relaxed text-justify">
                  {p}
                </p>
              ))}

              {sec.image && (
                <div className="space-y-2">
                  <div className="w-full h-[360px] sm:h-[440px] rounded-2xl overflow-hidden bg-[#012d1d] shadow-sm">
                    <img 
                      src={sec.image} 
                      alt={sec.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between text-xs text-[#717973] font-mono px-1">
                    <span>{sec.imageCaption}</span>
                    {sec.cameraExif && <span className="text-[#a73918] font-bold">{sec.cameraExif}</span>}
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* 3 Days 2 Nights Curator Itinerary */}
          <section className="p-6 sm:p-8 bg-white rounded-3xl border border-[#c1c8c2]/30 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#c1c8c2]/20 pb-4">
              <div>
                <span className="text-[#a73918] font-mono text-xs uppercase tracking-widest font-bold">
                  Sổ Tay Khảo Sát Ký Sự
                </span>
                <h3 className="font-serif-story font-bold text-xl sm:text-2xl text-[#012d1d]">
                  Lộ Trình Trải Nghiệm Di Sản Huế 3N2Đ
                </h3>
              </div>
              <span className="px-3 py-1 bg-[#012d1d] text-white rounded-full text-xs font-mono">
                Chuẩn Nhịp Chậm &amp; Nhiếp Ảnh
              </span>
            </div>

            <div className="space-y-6">
              {story.itinerary.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="w-8 h-8 rounded-full bg-[#1b4332] text-white flex items-center justify-center font-mono text-xs font-bold shrink-0">
                      0{idx + 1}
                    </span>
                    {idx < story.itinerary.length - 1 && <div className="w-0.5 h-full bg-[#c1c8c2]/30 my-1"></div>}
                  </div>
                  <div className="space-y-1 flex-1">
                    <span className="font-mono text-xs uppercase text-[#a73918] font-bold">
                      {item.day}: {item.title}
                    </span>
                    <div className="text-xs text-[#414844] space-y-1 leading-relaxed">
                      <div><strong>Sáng:</strong> {item.morning}</div>
                      <div><strong>Chiều:</strong> {item.afternoon}</div>
                      <div><strong>Tối:</strong> {item.evening}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-[#f7f4e1] rounded-2xl border border-[#c1c8c2]/30 text-xs text-[#414844] space-y-1">
              <span className="font-bold text-[#012d1d] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#a73918]">restaurant</span>
                Địa chỉ ẩm thực di sản chọn lọc bởi ký giả:
              </span>
              <p className="leading-relaxed text-[#717973]">
                • Bún bò Mụ Kéo: 20 Bạch Đằng (06:00 - 09:30)<br />
                • Bánh bèo chén cung đình Bà Đỏ: 08 Nguyễn Bỉnh Khiêm<br />
                • Cơm Hến O Nhỏ: Đường Trương Định (ngon mộc mạc đúng vị cay Huế)
              </p>
            </div>
          </section>

          {/* Reader Engagement & Comments Module */}
          <section className="p-6 sm:p-8 bg-white rounded-3xl border border-[#c1c8c2]/30 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#c1c8c2]/20 pb-4">
              <div>
                <h4 className="font-display font-bold text-lg text-[#012d1d]">
                  Bạn đã từng đặt chân đến Cố Đô Huế?
                </h4>
                <p className="text-xs text-[#717973]">
                  Chia sẻ cảm nhận hoặc lưu lại các chỉ dẫn để chuẩn bị cho chuyến thám hiểm tiếp theo.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleLike}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    hasLiked 
                      ? 'bg-[#ffdbd1] text-[#a73918]' 
                      : 'bg-[#f1eedb] text-[#012d1d] hover:bg-[#e6e3d0]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {hasLiked ? 'favorite' : 'favorite_border'}
                  </span>
                  <span>{likes} Yêu thích</span>
                </button>

                <button
                  onClick={onToggleBookmark}
                  className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                    isBookmarked ? 'bg-[#a73918] text-white border-[#a73918]' : 'bg-[#f1eedb] text-[#012d1d] border-[#c1c8c2]/30'
                  }`}
                  title="Lưu ký sự"
                >
                  <span className="material-symbols-outlined text-[18px]">bookmark</span>
                </button>
              </div>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Để lại lời nhắn, câu hỏi về di tích cho ban biên tập ký sự..."
                  className="flex-1 px-4 py-2.5 bg-[#f7f4e1] rounded-xl text-xs text-[#1c1c11] focus:outline-none focus:bg-white border border-[#c1c8c2]/30"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shrink-0"
                >
                  Gửi phản hồi
                </button>
              </div>

              {commentSubmitted && (
                <div className="text-xs text-[#3f6653] font-medium flex items-center gap-1.5 animate-fadeIn">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Cảm ơn bạn! Bình luận sẽ được kiểm duyệt và hiển thị trong ấn bản trực tuyến.
                </div>
              )}
            </form>
          </section>

        </article>

        {/* Right Column: Expedition Field Specs & Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          
          {/* Field Specification Card (Sticky) */}
          <div className="p-6 bg-white rounded-3xl border border-[#c1c8c2]/30 shadow-xs space-y-4 sticky top-28">
            <div className="flex items-center justify-between pb-3 border-b border-[#c1c8c2]/20">
              <div className="flex items-center gap-2 text-[#012d1d] font-display font-bold text-base">
                <span className="material-symbols-outlined text-[#a73918]">explore</span>
                <span>Thông Số Thực Địa</span>
              </div>
              <span className="text-[11px] font-mono bg-[#1b4332] text-[#c1ecd4] px-2 py-0.5 rounded font-bold">
                VN-HUE-04
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#f7f4e1] rounded-xl space-y-1">
                <div className="flex items-center justify-between text-[#717973] font-mono text-[11px]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#a73918]">pin_drop</span>
                    TỌA ĐỘ GPS
                  </span>
                  <span className="font-bold text-[#012d1d]">{story.fieldSpecs.gps}</span>
                </div>
                <p className="text-[11px] text-[#717973]">Kinh thành Huế, ngã ba sông An Cựu &amp; sông Hương</p>
              </div>

              <div className="p-3 bg-[#f7f4e1] rounded-xl space-y-1">
                <div className="flex items-center justify-between text-[#717973] font-mono text-[11px]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#a73918]">wb_sunny</span>
                    THỜI ĐIỂM VÀNG
                  </span>
                  <span className="font-bold text-[#012d1d]">Th1-Th4 &amp; Th9-Th11</span>
                </div>
                <p className="text-[11px] text-[#717973]">Tránh nắng gắt tháng 6 - 7 và mưa dầm tháng 12</p>
              </div>

              <div className="p-3 bg-[#f7f4e1] rounded-xl space-y-1">
                <div className="flex items-center justify-between text-[#717973] font-mono text-[11px]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#a73918]">photo_camera</span>
                    GIỜ CHỤP ẢNH ĐẸP
                  </span>
                  <span className="font-bold text-[#012d1d]">{story.fieldSpecs.goldenHours}</span>
                </div>
                <p className="text-[11px] text-[#717973]">Sương sớm bảng lảng sông Hương; Ráng tím hoàng hôn Kỳ Đài</p>
              </div>

              <div className="p-3 bg-[#f7f4e1] rounded-xl space-y-1">
                <div className="flex items-center justify-between text-[#717973] font-mono text-[11px]">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-[#a73918]">gavel</span>
                    QUY CHUẨN TRANG PHỤC
                  </span>
                  <span className="font-bold text-[#a73918]">Lịch sự, nghiêm cẩn</span>
                </div>
                <p className="text-[11px] text-[#717973]">Khu vực Điện thờ &amp; Lăng tẩm yêu cầu quần/váy quá gối</p>
              </div>
            </div>

            {/* Heritage conservation pledge */}
            <div className="p-3.5 bg-[#eaf0ee] rounded-xl border border-[#d5e1dc] text-xs text-[#1b4332] space-y-1">
              <span className="font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#3f6653]">forest</span>
                Thông Điệp Bảo Tồn Di Sản
              </span>
              <p className="text-[11px] leading-relaxed text-[#414844]">
                Không chạm tay vào hiện vật cổ, không viết vẽ lên thành vách lăng tẩm và ưu tiên sử dụng bình nước cá nhân khi tham quan.
              </p>
            </div>

            <button
              onClick={() => onNavigateTab('planner')}
              className="w-full py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">route</span>
              <span>Lên Lịch Trình Đến Cố Đô Huế</span>
            </button>
          </div>

          {/* Photographer Profile Card */}
          <div className="p-6 bg-white rounded-3xl border border-[#c1c8c2]/30 shadow-xs space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#a73918] font-bold block">
              Đội Ngũ Thực Địa
            </span>
            <div className="flex items-center gap-3">
              <img 
                src={story.authorAvatar} 
                alt={story.author}
                className="w-14 h-14 rounded-full object-cover shadow-sm ring-2 ring-[#c1ecd4]" 
              />
              <div>
                <h5 className="font-display font-bold text-sm text-[#012d1d]">Nguyễn Hoàng Long</h5>
                <span className="text-xs text-[#717973]">{story.authorRole}</span>
              </div>
            </div>
            <p className="text-xs text-[#414844] italic leading-relaxed">
              "Chúng tôi đã mất 3 tuần đợi ánh bình minh sương sớm tháng Tư trên Kỳ Đài chỉ để có được 4 khung hình lột tả được vẻ tĩnh mịch chân thực nhất của đất thần kinh."
            </p>
            <div className="grid grid-cols-2 gap-2 text-center text-xs pt-2 border-t border-[#c1c8c2]/20 font-mono">
              <div className="p-2 bg-[#f7f4e1] rounded-xl">
                <span className="font-display font-bold text-base text-[#012d1d] block">48+</span>
                <span className="text-[10px] text-[#717973]">Bộ ảnh thực địa</span>
              </div>
              <div className="p-2 bg-[#f7f4e1] rounded-xl">
                <span className="font-display font-bold text-base text-[#012d1d] block">12 Năm</span>
                <span className="text-[10px] text-[#717973]">Gắn bó Huế</span>
              </div>
            </div>
          </div>

        </aside>

      </div>

      {/* 5. RELATED STORIES */}
      <section className="w-full max-w-[1440px] mx-auto px-margin py-16 border-t border-[#c1c8c2]/30 mt-16 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-mono tracking-wider text-[#a73918] font-bold block">
              Tuyển Tập Cùng Chuyên Mục
            </span>
            <h3 className="font-display font-bold text-2xl text-[#012d1d]">
              Chương 01: Di Sản Cội Nguồn &amp; Cố Đô
            </h3>
          </div>
          <button onClick={() => onNavigateTab('magazine')} className="text-xs font-bold text-[#012d1d] hover:underline">
            Xem toàn bộ 14 ký sự →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => onNavigateTab('magazine')}
            className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs hover:shadow-lg transition-all cursor-pointer group space-y-3"
          >
            <div className="w-full h-44 rounded-xl overflow-hidden bg-[#012d1d]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfw8pqrRYjZnqZi7yn0vsC7pjQ5ttxoYj3Kz0iIOysomM7eQj4oV7Armx_ZUzm5IffYlSR06ZMH7GNlrj-iECOOLtFDKPmmYagX_EEwvxJhrEBcHZOyLB6mfDY0Z1RdnC9ntKHKf0P5H-LVxP2QBKzJIihUdGq5f3xnVgD1yl7ga_0jSJjwpQKHh4PR8ti7cpFCqqFqKtnOpX4SFrQNcAnDTET1bv-g6fLYDSJCV4hfQn9T-fchoIu" 
                alt="Phố Cổ Hội An"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#a73918] uppercase font-bold">Ký sự số 05 • 9 phút đọc</span>
              <h4 className="font-display font-bold text-sm text-[#012d1d] group-hover:text-[#a73918] transition-colors mt-0.5">
                Phố Cổ Hội An: Ánh Hoa Đăng Dưới Mái Ngói Âm Dương
              </h4>
            </div>
          </div>

          <div 
            onClick={() => onNavigateTab('magazine')}
            className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs hover:shadow-lg transition-all cursor-pointer group space-y-3"
          >
            <div className="w-full h-44 rounded-xl overflow-hidden bg-[#012d1d]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZDEIDh4y65tG-FcI-dCwJNB3ICfNngb4Jbp-ljqE1Sd2VrZft3MyKPQqaeHgm9fKjx3bIF0HI3K24PJ9BTAAi1lsxBT6RnFe7uAc8cIPHwTdg7ej8SGond-FzwMabu03z3wuWuMMofzeaVdaFzteuoki73KerF8pDr4_Mv_TgJWPQh0EexNXK4-qu_f-pxb-P6IBF5qKruthf8kCBy37spF2KukQf-6WU422NDKBHbAGj8bfJ1mX5XkcHfZ5hAO4z3A" 
                alt="Thánh Địa Mỹ Sơn"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#a73918] uppercase font-bold">Ký sự số 06 • 14 phút đọc</span>
              <h4 className="font-display font-bold text-sm text-[#012d1d] group-hover:text-[#a73918] transition-colors mt-0.5">
                Thánh Địa Mỹ Sơn: Bí Ẩn Kỹ Thuật Mài Chập Cổ Đại
              </h4>
            </div>
          </div>

          <div 
            onClick={() => onNavigateTab('magazine')}
            className="p-4 bg-white rounded-2xl border border-[#c1c8c2]/30 shadow-xs hover:shadow-lg transition-all cursor-pointer group space-y-3"
          >
            <div className="w-full h-44 rounded-xl overflow-hidden bg-[#012d1d]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUMofS3gd5IJg3JhPfSnFCwrad86YSVU51aXCc4anOv2bTsuXhUzj5W4pYEjl61B-B71W8tTE3W0vWYi8FujmwFQv3eVhoiin4hulRRtx_9WqAqjHtNyM4vfTp869eb4-YZxNVXyMrJLk1VH0Qxj7Wp15Dv0Yg_Lm-g7iBZOAShsEaeZtijVMtPk7Mia9Y2Q3kGOpZU2J_xb-vG4Pg8gua1jYEKiO6qdu9EHwtCjZzJT-1-zsDmaZV" 
                alt="Tràng An Ninh Bình"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#a73918] uppercase font-bold">Ký sự số 07 • 11 phút đọc</span>
              <h4 className="font-display font-bold text-sm text-[#012d1d] group-hover:text-[#a73918] transition-colors mt-0.5">
                Cố Đô Hoa Lư &amp; Dải Thủy Đạo Tràng An Huyền Bí
              </h4>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
