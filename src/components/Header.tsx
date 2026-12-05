import React from 'react';
import { NavigationTab } from '../types';

interface HeaderProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  savedCount: number;
  cartCount: number;
  openSavedDrawer: () => void;
  openCommandPalette: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  cartCount,
  openSavedDrawer,
  openCommandPalette
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-[#fdfae7]/95 backdrop-blur-xl border-b border-[#c1c8c2]/30 shadow-[0_1px_8px_rgba(27,43,33,0.06)] transition-all">
      <div className="h-20 w-full max-w-[1440px] mx-auto px-margin flex items-center justify-between gap-8">
        
        {/* Zone 1: Single text element wordmark with logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            title="Về Trang chủ"
          >
            <div className="w-11 h-11 rounded-xl bg-[#1b4332] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform overflow-hidden shrink-0">
              <img
                src="/assets/aistudio/C_m_Nang_Du_L_ch_Di_S_n_Vi_t_09805449.png"
                alt="Logo Cẩm Nang Du Lịch Di Sản Việt"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg md:text-xl text-[#012d1d] tracking-tight leading-none whitespace-nowrap">
                Cẩm Nang Du Lịch Di Sản Việt
              </span>
              <span className="font-mono text-[10px] text-[#a73918] tracking-widest uppercase font-semibold mt-0.5">
                Vietnam Heritage &amp; Wild Expedition
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation Links (Clean, Single-line, No pill clutter) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium text-[#414844] overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('home')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'home' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Trang chủ
          </button>
          <button
            onClick={() => setActiveTab('atlas')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'atlas' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Atlas Di Sản
          </button>
          <button
            onClick={() => setActiveTab('destinations')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'destinations' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Địa điểm
          </button>
          <button
            onClick={() => setActiveTab('experiences')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'experiences' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Trải nghiệm
          </button>
          <button
            onClick={() => setActiveTab('planner')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'planner' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Lên kế hoạch
          </button>
          <button
            onClick={() => setActiveTab('magazine')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'magazine' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Tạp chí ký sự
          </button>
          <button
            onClick={() => setActiveTab('field-notebook')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'field-notebook' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Sổ tay thực địa
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'events' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Sự kiện
          </button>
          <button
            onClick={() => setActiveTab('shop')}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === 'shop' 
                ? 'text-[#012d1d] font-bold border-b-2 border-[#012d1d]' 
                : 'hover:text-[#012d1d]'
            }`}
          >
            Mua sắm
          </button>
        </nav>

        {/* Zone 3: Primary Action & Quick Tool Triggers */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Search Trigger */}
          <button
            onClick={openCommandPalette}
            className="hidden sm:flex items-center gap-2 px-3 py-2 bg-[#f1eedb] hover:bg-[#ece9d6] text-[#414844] rounded-lg transition-colors text-xs font-medium cursor-pointer"
            title="Tìm kiếm tọa độ & di sản (⌘K)"
          >
            <span className="material-symbols-outlined text-[18px] text-[#717973]">search</span>
            <span className="hidden md:inline">Tìm tọa độ...</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-[#e6e3d0] rounded font-mono text-[#414844]">⌘K</kbd>
          </button>

          {/* Saved Drawer Trigger */}
          <button
            onClick={openSavedDrawer}
            className="relative p-2 rounded-lg bg-[#f1eedb] hover:bg-[#ece9d6] text-[#012d1d] transition-colors cursor-pointer"
            title="Danh sách đã lưu"
          >
            <span className="material-symbols-outlined text-[20px]">bookmark</span>
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#a73918] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {savedCount}
              </span>
            )}
          </button>

          {/* Shopping Cart & Checkout Trigger */}
          <button
            onClick={() => setActiveTab('shop')}
            className={`relative p-2 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'shop'
                ? 'bg-[#012d1d] text-[#fdfae7]'
                : 'bg-[#f1eedb] hover:bg-[#ece9d6] text-[#012d1d]'
            }`}
            title="Cửa hàng & Thanh toán"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#a73918] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Primary Action Button */}
          <button
            onClick={() => setActiveTab('planner')}
            className="px-4 sm:px-5 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold text-xs sm:text-sm rounded-lg shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">route</span>
            <span>Lên lịch trình</span>
          </button>
        </div>

      </div>

      {/* Mobile Secondary Sub-navigation Scroller */}
      <div className="lg:hidden w-full bg-[#f1eedb]/90 border-t border-[#c1c8c2]/30 px-4 py-2 overflow-x-auto no-scrollbar flex items-center gap-4 text-xs font-medium text-[#414844]">
        <button
          onClick={() => setActiveTab('home')}
          className={`whitespace-nowrap ${activeTab === 'home' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Trang chủ
        </button>
        <button
          onClick={() => setActiveTab('atlas')}
          className={`whitespace-nowrap ${activeTab === 'atlas' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Atlas
        </button>
        <button
          onClick={() => setActiveTab('destinations')}
          className={`whitespace-nowrap ${activeTab === 'destinations' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Địa điểm
        </button>
        <button
          onClick={() => setActiveTab('experiences')}
          className={`whitespace-nowrap ${activeTab === 'experiences' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Trải nghiệm
        </button>
        <button
          onClick={() => setActiveTab('planner')}
          className={`whitespace-nowrap ${activeTab === 'planner' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Kế hoạch
        </button>
        <button
          onClick={() => setActiveTab('magazine')}
          className={`whitespace-nowrap ${activeTab === 'magazine' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Tạp chí
        </button>
        <button
          onClick={() => setActiveTab('field-notebook')}
          className={`whitespace-nowrap ${activeTab === 'field-notebook' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Sổ tay
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`whitespace-nowrap ${activeTab === 'events' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Sự kiện
        </button>
        <button
          onClick={() => setActiveTab('shop')}
          className={`whitespace-nowrap ${activeTab === 'shop' ? 'text-[#012d1d] font-bold' : ''}`}
        >
          Mua sắm
        </button>
      </div>
    </header>
  );
};
