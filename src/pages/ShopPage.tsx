import React, { useState, useMemo } from 'react';
import {
  CartItem,
  OrderRecord,
  PaymentMethod,
  ProductCategory,
  StoreProduct,
} from '../types';
import { STORE_PRODUCTS } from '../data/mockData';

interface ShopPageProps {
  cart: CartItem[];
  onAddToCart: (product: StoreProduct, quantity?: number) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  orders: OrderRecord[];
  onCompleteOrder: (order: OrderRecord) => void;
}

type CheckoutStep = 'cart' | 'checkout' | 'receipt';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  all: 'Tất cả sản phẩm',
  gear: 'Trang bị thực địa',
  handbook: 'Ấn bản & Bản đồ',
  craft: 'Thủ công bản địa',
  voucher: 'Thẻ trải nghiệm',
};

const CITIES = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Thừa Thiên Huế',
  'Lào Cai',
  'Quảng Bình',
  'Quảng Ninh',
  'Khánh Hòa',
  'Lâm Đồng',
  'Tỉnh / Thành phố khác',
];

function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} ₫`;
}

function VietQRPreview({ orderCode, amount }: { orderCode: string; amount: number }) {
  return (
    <div className="bg-white border border-[#c1c8c2]/60 rounded-xl p-3.5 flex items-center gap-3.5">
      <div className="w-20 h-20 rounded-lg bg-[#fdfae7] border border-[#012d1d]/20 p-1.5 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 64 64" className="w-full h-full text-[#012d1d]" aria-hidden="true">
          <rect x="4" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="10" y="10" width="6" height="6" fill="currentColor" />
          <rect x="42" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="48" y="10" width="6" height="6" fill="currentColor" />
          <rect x="4" y="42" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="4" />
          <rect x="10" y="48" width="6" height="6" fill="currentColor" />
          <rect x="28" y="6" width="6" height="6" fill="currentColor" />
          <rect x="28" y="18" width="8" height="6" fill="currentColor" />
          <rect x="6" y="28" width="8" height="6" fill="currentColor" />
          <rect x="20" y="28" width="10" height="8" fill="currentColor" />
          <rect x="34" y="28" width="8" height="8" fill="currentColor" />
          <rect x="48" y="28" width="12" height="6" fill="currentColor" />
          <rect x="28" y="42" width="8" height="6" fill="currentColor" />
          <rect x="42" y="42" width="10" height="10" fill="currentColor" />
          <rect x="28" y="54" width="10" height="6" fill="currentColor" />
          <rect x="54" y="52" width="6" height="8" fill="currentColor" />
        </svg>
      </div>
      <div className="min-w-0 space-y-1 text-xs">
        <p className="font-semibold text-[#012d1d]">Chuyển khoản VietQR 24/7</p>
        <p className="text-[#414844]">Vietcombank · STK: <span className="font-mono font-semibold text-[#1c1c11]">1029384756</span></p>
        <p className="text-[#414844]">Chủ TK: <span className="font-medium text-[#1c1c11]">DI SAN VIET EXPEDITION</span></p>
        <p className="text-[#414844]">
          Nội dung: <span className="font-mono font-semibold text-[#a73918]">{orderCode}</span> ·{' '}
          <span className="font-mono font-semibold text-[#012d1d] tabular-nums">{formatVnd(amount)}</span>
        </p>
      </div>
    </div>
  );
}

export const ShopPage: React.FC<ShopPageProps> = ({
  cart,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  orders,
  onCompleteOrder,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('cart');
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);

  // Promo state
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hà Nội');
  const [shippingAddress, setShippingAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vietqr');
  const [formError, setFormError] = useState<string | null>(null);

  // Latest / inspected receipt
  const [activeReceipt, setActiveReceipt] = useState<OrderRecord | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = STORE_PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const shippingFee = useMemo(() => {
    if (subtotal === 0) return 0;
    if (subtotal >= 1500000 || appliedPromo === 'LNT2025') return 0;
    return 35000;
  }, [subtotal, appliedPromo]);

  const discount = useMemo(() => {
    if (appliedPromo === 'DISAN10') {
      return Math.round(subtotal * 0.1);
    }
    return 0;
  }, [subtotal, appliedPromo]);

  const grandTotal = Math.max(0, subtotal + shippingFee - discount);

  const getCartQuantity = (productId: string) =>
    cart.find((c) => c.product.id === productId)?.quantity ?? 0;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoMessage({ type: 'err', text: 'Vui lòng nhập mã ưu đãi (ví dụ: DISAN10 hoặc LNT2025).' });
      return;
    }
    if (code === 'DISAN10') {
      setAppliedPromo('DISAN10');
      setPromoMessage({ type: 'ok', text: 'Đã áp dụng mã DISAN10: Giảm 10% giá trị sản phẩm.' });
    } else if (code === 'LNT2025') {
      setAppliedPromo('LNT2025');
      setPromoMessage({ type: 'ok', text: 'Đã áp dụng mã LNT2025: Miễn phí vận chuyển toàn quốc.' });
    } else {
      setPromoMessage({ type: 'err', text: 'Mã chưa hợp lệ. Thử DISAN10 hoặc LNT2025.' });
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (cart.length === 0) {
      setFormError('Giỏ hàng của bạn đang trống.');
      return;
    }

    const cleanName = customerName.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const cleanEmail = email.trim();
    const cleanAddress = shippingAddress.trim();

    if (cleanName.length < 2) {
      setFormError('Vui lòng nhập đầy đủ họ và tên người nhận.');
      return;
    }
    if (!/^[0-9]{9,11}$/.test(cleanPhone)) {
      setFormError('Số điện thoại cần gồm 9–11 chữ số hợp lệ.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFormError('Địa chỉ email chưa đúng định dạng.');
      return;
    }
    if (cleanAddress.length < 6) {
      setFormError('Vui lòng nhập địa chỉ giao hàng chi tiết (số nhà, đường, phường/xã).');
      return;
    }

    const orderId = `DH${Date.now().toString().slice(-6)}`;
    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: new Date().toLocaleString('vi-VN'),
      customerName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      city,
      shippingAddress: cleanAddress,
      paymentMethod,
      notes: notes.trim() || undefined,
      promoCode: appliedPromo ?? undefined,
      items: cart.map((item) => ({ ...item })),
      subtotal,
      shippingFee,
      discount,
      total: grandTotal,
    };

    onCompleteOrder(newOrder);
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
    setPromoMessage(null);
    setActiveReceipt(newOrder);
    setCheckoutStep('receipt');
  };

  return (
    <div className="w-full bg-[#fdfae7] min-h-screen pb-20">
      {/* Editorial Hero Banner */}
      <section className="w-full bg-[#012d1d] text-[#fdfae7] border-b border-[#1b4332]">
        <div className="w-full max-w-[1440px] mx-auto px-margin py-10 md:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#c1ecd4]">
              Ấn Bản Thực Địa · Trang Bị Sinh Tồn · Thủ Công Bản Địa
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight">
              Cửa Hàng Di Sản &amp; Thanh Toán Trực Tuyến
            </h1>
            <p className="text-sm sm:text-base text-[#a5d0b9] leading-relaxed">
              Chọn mua ấn bản sách ảnh, bản đồ địa hình chống nước, trang bị leo núi và sản phẩm thủ công từ hợp tác xã địa phương. 10% giá trị đơn hàng đóng góp vào quỹ bảo tồn thiên nhiên Leave No Trace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#c1ecd4] border-t lg:border-t-0 pt-4 lg:pt-0 border-[#1b4332]">
            <div>
              <span className="block font-mono text-lg font-bold text-white tabular-nums">
                {STORE_PRODUCTS.length}
              </span>
              <span>Sản phẩm tuyển chọn</span>
            </div>
            <div className="h-8 w-px bg-[#274e3d]" aria-hidden="true" />
            <div>
              <span className="block font-mono text-lg font-bold text-white tabular-nums">
                1.500.000 ₫
              </span>
              <span>Miễn phí giao hàng toàn quốc</span>
            </div>
            <div className="h-8 w-px bg-[#274e3d]" aria-hidden="true" />
            <div>
              <span className="block font-mono text-lg font-bold text-[#ffb5a0]">
                DISAN10
              </span>
              <span>Mã ưu đãi giảm 10%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="w-full max-w-[1440px] mx-auto px-margin pt-8 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#c1c8c2]/40">
          {/* Category Segmented Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-[#f1eedb] rounded-xl overflow-x-auto no-scrollbar">
            {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#012d1d] text-[#fdfae7] shadow-xs'
                      : 'text-[#414844] hover:text-[#012d1d] hover:bg-[#fdfae7]/60'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <span className="material-symbols-outlined text-[18px] text-[#717973] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm balo, bản đồ, trà Shan Tuyết..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#c1c8c2]/60 rounded-lg text-xs text-[#1c1c11] placeholder:text-[#717973] focus:outline-none focus:border-[#012d1d]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sắp xếp sản phẩm"
              className="px-3 py-2 bg-white border border-[#c1c8c2]/60 rounded-lg text-xs font-medium text-[#1c1c11] focus:outline-none focus:border-[#012d1d] cursor-pointer"
            >
              <option value="featured">Sắp xếp: Tuyển chọn</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>
      </section>

      {/* Main Split Workspace: Catalog (Left) + Cart & Checkout (Right) */}
      <section className="w-full max-w-[1440px] mx-auto px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Product Catalog */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-6">
            {filteredProducts.length === 0 ? (
              <div className="bg-[#f1eedb] border border-[#c1c8c2]/50 rounded-2xl p-12 text-center space-y-3">
                <span className="material-symbols-outlined text-[40px] text-[#717973]">
                  inventory_2
                </span>
                <p className="font-display font-semibold text-lg text-[#012d1d]">
                  Không tìm thấy sản phẩm phù hợp
                </p>
                <p className="text-sm text-[#414844]">
                  Thử xóa bộ lọc tìm kiếm hoặc chọn danh mục khác để xem toàn bộ vật phẩm di sản.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 bg-[#012d1d] text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Hiển thị tất cả
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProducts.map((product) => {
                  const qtyInCart = getCartQuantity(product.id);
                  return (
                    <article
                      key={product.id}
                      className="bg-white border border-[#c1c8c2]/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-[0_12px_32px_rgba(27,43,33,0.08)]"
                    >
                      <div>
                        {/* Product Photo */}
                        <div className="relative aspect-[16/10] bg-[#f1eedb] overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover crisp-img cursor-pointer"
                            onClick={() => setSelectedProduct(product)}
                          />
                          {product.badge && (
                            <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#012d1d]/90 text-[#fdfae7] text-[11px] font-semibold rounded-md">
                              {product.badge}
                            </span>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="p-5 space-y-3">
                          <div className="flex items-center gap-2 text-xs text-[#717973]">
                            <span>{product.origin}</span>
                            <span aria-hidden="true">·</span>
                            <span>Còn {product.inStock}</span>
                          </div>

                          <div>
                            <h2
                              onClick={() => setSelectedProduct(product)}
                              className="font-display font-bold text-base sm:text-lg text-[#012d1d] leading-snug hover:text-[#a73918] transition-colors cursor-pointer"
                            >
                              {product.name}
                            </h2>
                            <p className="text-xs font-medium text-[#3f6653] mt-0.5">
                              {product.subtitle}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-[#414844] leading-relaxed line-clamp-2">
                            {product.description}
                          </p>

                          <p className="text-[11px] font-mono text-[#717973] pt-1 border-t border-[#c1c8c2]/30">
                            {product.specs.join(' · ')}
                          </p>
                        </div>
                      </div>

                      {/* Price & Purchase Controls */}
                      <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-mono font-bold text-lg text-[#012d1d] tabular-nums">
                            {formatVnd(product.price)}
                          </div>
                          {product.originalPrice && (
                            <div className="font-mono text-xs text-[#717973] line-through tabular-nums">
                              {formatVnd(product.originalPrice)}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="px-3 py-2 rounded-lg border border-[#c1c8c2]/70 hover:bg-[#f1eedb] text-[#414844] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Chi tiết
                          </button>

                          {qtyInCart === 0 ? (
                            <button
                              type="button"
                              onClick={() => {
                                onAddToCart(product);
                                if (checkoutStep === 'receipt') {
                                  setCheckoutStep('cart');
                                }
                              }}
                              className="px-4 py-2 rounded-lg bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shadow-xs"
                            >
                              <span className="material-symbols-outlined text-[16px]">
                                add_shopping_cart
                              </span>
                              <span>Chọn mua</span>
                            </button>
                          ) : (
                            <div className="flex items-center bg-[#f1eedb] border border-[#012d1d]/25 rounded-lg overflow-hidden">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                className="px-2.5 py-1.5 text-[#012d1d] hover:bg-[#e6e3d0] font-bold text-sm cursor-pointer"
                                aria-label="Giảm số lượng"
                              >
                                −
                              </button>
                              <span className="px-2.5 font-mono text-xs font-bold text-[#012d1d] tabular-nums">
                                {qtyInCart}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                disabled={qtyInCart >= product.inStock}
                                className="px-2.5 py-1.5 text-[#012d1d] hover:bg-[#e6e3d0] disabled:opacity-40 font-bold text-sm cursor-pointer"
                                aria-label="Tăng số lượng"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Cart & Checkout Panel */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white border border-[#c1c8c2]/60 rounded-2xl shadow-[0_12px_36px_rgba(27,43,33,0.08)] overflow-hidden">
              {/* Panel Header & Stepper */}
              <div className="bg-[#012d1d] text-[#fdfae7] px-5 py-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-[#c1ecd4]">
                      shopping_bag
                    </span>
                    <h2 className="font-display font-bold text-base">
                      {checkoutStep === 'cart' && `Giỏ Hàng (${totalItems})`}
                      {checkoutStep === 'checkout' && 'Thông Tin Thanh Toán'}
                      {checkoutStep === 'receipt' && 'Xác Nhận Đơn Hàng'}
                    </h2>
                  </div>
                  {cart.length > 0 && checkoutStep !== 'receipt' && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-[11px] text-[#c1ecd4] hover:text-white underline cursor-pointer"
                    >
                      Xóa giỏ
                    </button>
                  )}
                </div>

                {/* Interactive Step Bar */}
                <div className="grid grid-cols-3 gap-1.5 text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className={`py-1.5 px-2 rounded-md text-center transition-colors cursor-pointer ${
                      checkoutStep === 'cart'
                        ? 'bg-[#c1ecd4] text-[#012d1d] font-bold'
                        : 'bg-[#1b4332] text-[#a5d0b9]'
                    }`}
                  >
                    1. Giỏ hàng
                  </button>
                  <button
                    type="button"
                    disabled={cart.length === 0}
                    onClick={() => cart.length > 0 && setCheckoutStep('checkout')}
                    className={`py-1.5 px-2 rounded-md text-center transition-colors ${
                      checkoutStep === 'checkout'
                        ? 'bg-[#c1ecd4] text-[#012d1d] font-bold'
                        : 'bg-[#1b4332] text-[#a5d0b9] disabled:opacity-50'
                    } ${cart.length > 0 ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                  >
                    2. Thanh toán
                  </button>
                  <div
                    className={`py-1.5 px-2 rounded-md text-center ${
                      checkoutStep === 'receipt'
                        ? 'bg-[#c1ecd4] text-[#012d1d] font-bold'
                        : 'bg-[#1b4332] text-[#a5d0b9]/75'
                    }`}
                  >
                    3. Hoàn tất
                  </div>
                </div>
              </div>

              {/* Step 1: Cart View */}
              {checkoutStep === 'cart' && (
                <div className="p-5 space-y-5">
                  {cart.length === 0 ? (
                    <div className="py-8 text-center space-y-3">
                      <span className="material-symbols-outlined text-[40px] text-[#c1c8c2]">
                        shopping_basket
                      </span>
                      <p className="text-sm font-medium text-[#1c1c11]">
                        Giỏ hàng của bạn hiện đang trống
                      </p>
                      <p className="text-xs text-[#717973] leading-relaxed">
                        Hãy chọn ấn bản cẩm nang, bản đồ chống nước hoặc trang bị dã ngoại ở danh sách bên cạnh để bắt đầu thanh toán.
                      </p>
                      <button
                        type="button"
                        onClick={() => onAddToCart(STORE_PRODUCTS[0])}
                        className="px-4 py-2 bg-[#f1eedb] hover:bg-[#e6e3d0] text-[#012d1d] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        + Thêm nhanh Cẩm Nang Bìa Cứng
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Cart Items List */}
                      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                        {cart.map(({ product, quantity }) => (
                          <div
                            key={product.id}
                            className="flex gap-3 pb-3 border-b border-[#c1c8c2]/30 last:border-b-0 last:pb-0"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-16 h-16 rounded-lg object-cover shrink-0 bg-[#f1eedb]"
                            />
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="text-xs font-semibold text-[#012d1d] leading-snug line-clamp-2">
                                  {product.name}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => onRemoveFromCart(product.id)}
                                  className="text-[#717973] hover:text-[#a73918] shrink-0 cursor-pointer"
                                  aria-label={`Xóa ${product.name}`}
                                >
                                  <span className="material-symbols-outlined text-[16px]">
                                    delete
                                  </span>
                                </button>
                              </div>

                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center bg-[#f1eedb] rounded-md">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(product.id, -1)}
                                    className="px-2 py-0.5 text-xs font-bold text-[#012d1d] cursor-pointer"
                                  >
                                    −
                                  </button>
                                  <span className="px-2 font-mono text-xs font-semibold tabular-nums">
                                    {quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(product.id, 1)}
                                    disabled={quantity >= product.inStock}
                                    className="px-2 py-0.5 text-xs font-bold text-[#012d1d] disabled:opacity-40 cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>
                                <span className="font-mono text-xs font-bold text-[#012d1d] tabular-nums">
                                  {formatVnd(product.price * quantity)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Promo Code Form */}
                      <form onSubmit={handleApplyPromo} className="space-y-2 pt-2 border-t border-[#c1c8c2]/40">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="Mã ưu đãi (DISAN10, LNT2025)"
                            className="flex-1 px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs uppercase font-mono placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-[#012d1d]"
                          />
                          <button
                            type="submit"
                            className="px-3.5 py-2 bg-[#f1eedb] hover:bg-[#e6e3d0] text-[#012d1d] text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer"
                          >
                            Áp dụng
                          </button>
                        </div>
                        {promoMessage && (
                          <p
                            className={`text-[11px] font-medium ${
                              promoMessage.type === 'ok' ? 'text-[#1b4332]' : 'text-[#a73918]'
                            }`}
                          >
                            {promoMessage.text}
                          </p>
                        )}
                      </form>

                      {/* Totals */}
                      <div className="space-y-2 pt-3 border-t border-[#c1c8c2]/40 text-xs">
                        <div className="flex justify-between text-[#414844]">
                          <span>Tạm tính ({totalItems} sản phẩm)</span>
                          <span className="font-mono tabular-nums">{formatVnd(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-[#414844]">
                          <span>Phí vận chuyển tiêu chuẩn</span>
                          <span className="font-mono tabular-nums">
                            {shippingFee === 0 ? 'Miễn phí' : formatVnd(shippingFee)}
                          </span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-[#1b4332] font-medium">
                            <span>Ưu đãi ({appliedPromo})</span>
                            <span className="font-mono tabular-nums">−{formatVnd(discount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between items-baseline pt-2 border-t border-[#c1c8c2]/40 text-sm font-bold text-[#012d1d]">
                          <span>Tổng thanh toán</span>
                          <span className="font-mono text-lg text-[#a73918] tabular-nums">
                            {formatVnd(grandTotal)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setFormError(null);
                          setCheckoutStep('checkout');
                        }}
                        className="w-full py-3 bg-[#a73918] hover:bg-[#862201] text-white font-display font-semibold text-sm rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Tiến hành thanh toán</span>
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Step 2: Checkout Form */}
              {checkoutStep === 'checkout' && (
                <form onSubmit={handleSubmitOrder} className="p-5 space-y-4">
                  {/* Compact Recap */}
                  <div className="bg-[#f1eedb] rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="text-[#414844]">
                      Đơn hàng gồm <strong className="text-[#012d1d]">{totalItems}</strong> sản phẩm
                    </span>
                    <span className="font-mono font-bold text-[#a73918] tabular-nums">
                      {formatVnd(grandTotal)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#012d1d] mb-1">
                        Họ và tên người nhận *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Nguyễn Minh An"
                        className="w-full px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs focus:outline-none focus:border-[#012d1d]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#012d1d] mb-1">
                          Số điện thoại *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0912345678"
                          className="w-full px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs font-mono focus:outline-none focus:border-[#012d1d]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#012d1d] mb-1">
                          Email nhận hóa đơn *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="email@domain.vn"
                          className="w-full px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs focus:outline-none focus:border-[#012d1d]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#012d1d] mb-1">
                        Tỉnh / Thành phố *
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs focus:outline-none focus:border-[#012d1d]"
                      >
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#012d1d] mb-1">
                        Địa chỉ giao hàng chi tiết *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="Số nhà, tên đường, phường/xã, quận/huyện"
                        className="w-full px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs focus:outline-none focus:border-[#012d1d]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#012d1d] mb-1">
                        Ghi chú giao hàng (tùy chọn)
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Giao giờ hành chính, gói quà tặng..."
                        className="w-full px-3 py-2 bg-[#fdfae7] border border-[#c1c8c2]/70 rounded-lg text-xs focus:outline-none focus:border-[#012d1d]"
                      />
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="space-y-2 pt-2 border-t border-[#c1c8c2]/40">
                    <span className="block text-xs font-semibold text-[#012d1d]">
                      Phương thức thanh toán
                    </span>

                    <label
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === 'vietqr'
                          ? 'bg-[#f1eedb] border-[#012d1d]'
                          : 'bg-white border-[#c1c8c2]/60 hover:bg-[#fdfae7]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'vietqr'}
                        onChange={() => setPaymentMethod('vietqr')}
                        className="mt-0.5 accent-[#012d1d]"
                      />
                      <div className="text-xs">
                        <span className="font-semibold text-[#012d1d] block">
                          Chuyển khoản ngân hàng qua mã VietQR
                        </span>
                        <span className="text-[#414844]">
                          Quét mã QR ngân hàng 24/7, xác nhận nhanh không mất phí giao dịch.
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === 'cod'
                          ? 'bg-[#f1eedb] border-[#012d1d]'
                          : 'bg-white border-[#c1c8c2]/60 hover:bg-[#fdfae7]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="mt-0.5 accent-[#012d1d]"
                      />
                      <div className="text-xs">
                        <span className="font-semibold text-[#012d1d] block">
                          Thanh toán khi nhận hàng (COD)
                        </span>
                        <span className="text-[#414844]">
                          Kiểm tra nguyên vẹn ấn bản và trang bị trước khi thanh toán.
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === 'wallet'
                          ? 'bg-[#f1eedb] border-[#012d1d]'
                          : 'bg-white border-[#c1c8c2]/60 hover:bg-[#fdfae7]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'wallet'}
                        onChange={() => setPaymentMethod('wallet')}
                        className="mt-0.5 accent-[#012d1d]"
                      />
                      <div className="text-xs">
                        <span className="font-semibold text-[#012d1d] block">
                          Ví điện tử / Thẻ nội địa Napas
                        </span>
                        <span className="text-[#414844]">
                          Tạo yêu cầu thanh toán trực tuyến qua cổng thanh toán đối tác.
                        </span>
                      </div>
                    </label>
                  </div>

                  {paymentMethod === 'vietqr' && (
                    <VietQRPreview orderCode="DISAN-TAM" amount={grandTotal} />
                  )}

                  {formError && (
                    <div className="p-3 rounded-lg bg-[#a73918]/10 border border-[#a73918]/35 text-xs text-[#862201] font-medium">
                      {formError}
                    </div>
                  )}

                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="px-4 py-2.5 rounded-xl border border-[#c1c8c2] hover:bg-[#f1eedb] text-[#414844] text-xs font-semibold cursor-pointer"
                    >
                      Quay lại
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 px-4 bg-[#012d1d] hover:bg-[#1b4332] text-white font-display font-semibold text-sm rounded-xl shadow-sm transition-colors cursor-pointer"
                    >
                      Xác nhận đặt hàng ({formatVnd(grandTotal)})
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Order Receipt */}
              {checkoutStep === 'receipt' && activeReceipt && (
                <div className="p-5 space-y-4">
                  <div className="bg-[#c1ecd4]/40 border border-[#3f6653]/30 rounded-xl p-4 flex items-start gap-3">
                    <span className="material-symbols-outlined text-[24px] text-[#012d1d] shrink-0">
                      verified
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-sm text-[#012d1d]">
                        Đặt hàng thành công · Mã #{activeReceipt.id}
                      </h3>
                      <p className="text-xs text-[#274e3d] leading-relaxed">
                        Biên nhận và mã tải dữ liệu GPX đã được ghi nhận cho{' '}
                        <strong>{activeReceipt.email}</strong>.
                      </p>
                    </div>
                  </div>

                  {activeReceipt.paymentMethod === 'vietqr' && (
                    <VietQRPreview orderCode={activeReceipt.id} amount={activeReceipt.total} />
                  )}

                  <div className="bg-[#fdfae7] border border-[#c1c8c2]/50 rounded-xl p-4 space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#717973]">Người nhận</span>
                      <span className="font-semibold text-[#1c1c11]">
                        {activeReceipt.customerName} · {activeReceipt.phone}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#717973] shrink-0">Địa chỉ</span>
                      <span className="text-right text-[#1c1c11]">
                        {activeReceipt.shippingAddress}, {activeReceipt.city}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#717973]">Thanh toán</span>
                      <span className="font-medium text-[#012d1d]">
                        {activeReceipt.paymentMethod === 'vietqr' && 'Chuyển khoản VietQR'}
                        {activeReceipt.paymentMethod === 'cod' && 'Thanh toán khi nhận hàng (COD)'}
                        {activeReceipt.paymentMethod === 'wallet' && 'Ví điện tử / Thẻ Napas'}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-[#c1c8c2]/40 space-y-1.5">
                      {activeReceipt.items.map((item) => (
                        <div key={item.product.id} className="flex justify-between gap-2">
                          <span className="text-[#414844] truncate">
                            {item.quantity}× {item.product.name}
                          </span>
                          <span className="font-mono text-[#1c1c11] shrink-0 tabular-nums">
                            {formatVnd(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#c1c8c2]/40 flex justify-between items-baseline font-bold text-[#012d1d]">
                      <span>Tổng thanh toán</span>
                      <span className="font-mono text-base text-[#a73918] tabular-nums">
                        {formatVnd(activeReceipt.total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-full py-2.5 bg-[#012d1d] hover:bg-[#1b4332] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    Tiếp tục chọn mua sản phẩm khác
                  </button>
                </div>
              )}
            </div>

            {/* Session Order History */}
            {orders.length > 0 && (
              <div className="bg-[#f1eedb] border border-[#c1c8c2]/50 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#012d1d]">
                    Đơn hàng gần đây ({orders.length})
                  </h3>
                </div>
                <div className="space-y-2">
                  {orders.map((order) => (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => {
                        setActiveReceipt(order);
                        setCheckoutStep('receipt');
                      }}
                      className="w-full flex items-center justify-between gap-2 p-2.5 bg-white hover:bg-[#fdfae7] border border-[#c1c8c2]/40 rounded-xl text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-xs font-bold text-[#012d1d]">
                          #{order.id}
                        </div>
                        <div className="text-[11px] text-[#717973] truncate">
                          {order.createdAt} · {order.items.reduce((s, i) => s + i.quantity, 0)} món
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#a73918] shrink-0 tabular-nums">
                        {formatVnd(order.total)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Product Detail Quick Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#313124]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#fdfae7] border border-[#c1c8c2]/60 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="aspect-[4/3] sm:aspect-auto bg-[#f1eedb]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-medium text-[#717973]">
                      {selectedProduct.origin}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(null)}
                      className="p-1 rounded-lg hover:bg-[#f1eedb] text-[#717973] cursor-pointer"
                      aria-label="Đóng chi tiết sản phẩm"
                    >
                      <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#012d1d] leading-snug">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#3f6653]">
                    {selectedProduct.subtitle}
                  </p>
                  <p className="text-sm text-[#414844] leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-[#c1c8c2]/40">
                    {selectedProduct.specs.map((spec) => (
                      <li key={spec} className="text-xs text-[#1c1c11] flex items-center gap-2">
                        <span className="material-symbols-outlined text-[15px] text-[#3f6653]">
                          check_circle
                        </span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#c1c8c2]/40 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono font-bold text-xl text-[#012d1d] tabular-nums">
                      {formatVnd(selectedProduct.price)}
                    </div>
                    <div className="text-[11px] text-[#717973]">
                      Còn {selectedProduct.inStock} sản phẩm sẵn sàng giao
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(selectedProduct);
                      if (checkoutStep === 'receipt') setCheckoutStep('cart');
                      setSelectedProduct(null);
                    }}
                    className="px-5 py-2.5 bg-[#a73918] hover:bg-[#862201] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Thêm vào giỏ hàng
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
