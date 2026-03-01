import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_MENU } from './data';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Send, 
  CheckCircle2,
  ChevronRight,
  Coffee,
  UtensilsCrossed,
  X,
  ClipboardList
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
  note: string;
}

// --- Menu Data Expanded from Images ---
const CATEGORIES = [
  "Trà Sữa - Sữa Tươi", 
  "Trà Trái Cây", 
  "Kem Tươi", 
  "Món Tuổi Thơ", 
  "Nước Ép", 
  "Soda", 
  "Sữa Chua", 
  "Nước Ngọt", 
  "Cà Phê - Bạc Xỉu", 
  "Trà Nóng", 
  "Topping",
  "Xiên & Chiên",
  "Khoai & Bánh",
  "Mì & Trứng",
  "Món Đặc Biệt",
  "Bánh Tráng",
  "Lai Rai",
  "Tất cả"
];

export default function App() {
  const [step, setStep] = useState<'table' | 'menu' | 'success'>('table');
  const [tableNumber, setTableNumber] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [menuType, setMenuType] = useState<'food' | 'drink'>('drink');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [orderHistory, setOrderHistory] = useState<{items: CartItem[], total: number, time: string}[]>([]);
  
  // States
  const [menuData, setMenuData] = useState<MenuItem[]>(INITIAL_MENU);
  
  // Load menu and history on mount
  useEffect(() => {
    fetchMenu();
    const saved = localStorage.getItem('thonmay_history');
    if (saved) {
      try {
        setOrderHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await fetch('/api/menu');
      const data = await res.json();
      setMenuData(data);
    } catch (e) {
      console.error("Failed to fetch menu");
    }
  };

  // --- Handlers ---
  const handleTableSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tableNumber.trim()) {
      setStep('menu');
    }
  };

  const addToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, note: '' }];
    });
  }, []);

  const removeFromCart = useCallback((id: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== id);
    });
  }, []);

  const updateItemNote = useCallback((id: number, note: string) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, note } : i));
  }, []);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const submitOrder = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tableNumber,
          items: cart,
          note: "" 
        })
      });

      if (response.ok) {
        // Save to history
        const newOrder = {
          items: [...cart],
          total: totalAmount,
          time: new Date().toLocaleString("vi-VN")
        };
        const updatedHistory = [newOrder, ...orderHistory];
        setOrderHistory(updatedHistory);
        localStorage.setItem('thonmay_history', JSON.stringify(updatedHistory));
        
        setStep('success');
      } else {
        const data = await response.json();
        alert(data.error || "Có lỗi xảy ra khi gửi đơn hàng.");
      }
    } catch (error) {
      alert("Không thể kết nối tới máy chủ.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredMenu = menuData.filter(item => {
    const isFood = ["Xiên & Chiên", "Khoai & Bánh", "Mì & Trứng", "Món Đặc Biệt", "Bánh Tráng", "Lai Rai"].includes(item.category);
    const matchesType = menuType === 'food' ? isFood : !isFood;
    const matchesCategory = activeCategory === 'Tất cả' || item.category === activeCategory;
    return matchesType && matchesCategory;
  });

  return (
    <div className="font-sans text-stone-900 selection:bg-[#eab308] selection:text-[#1a3024]">
      {step === 'table' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center min-h-screen p-6 bg-[#1a3024]"
        >
          <div className="w-full max-w-md p-8 bg-[#244032] rounded-3xl shadow-2xl border border-[#2d4f3c]">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-[#2d4f3c] rounded-full border border-[#eab308]/20">
                <Coffee className="w-12 h-12 text-[#eab308]" />
              </div>
            </div>
            <h1 className="text-4xl font-serif text-center text-white mb-2 uppercase tracking-tighter">Thôn Mây</h1>
            <p className="text-[#eab308] text-center mb-8 font-medium tracking-widest text-sm">COFFEE & FOOD</p>
            
            <form onSubmit={handleTableSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-stone-400 mb-2 uppercase tracking-[0.2em] text-center">Mời nhập số bàn (Ví dụ: A13, B12)</label>
                <input 
                  type="text" 
                  required
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value.toUpperCase())}
                  placeholder="A01"
                  className="w-full px-4 py-6 text-5xl text-center bg-transparent text-white border-b-2 border-[#eab308] focus:border-white transition-all outline-none font-serif uppercase"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-[#eab308] text-[#1a3024] rounded-xl font-bold text-lg hover:bg-white transition-all shadow-xl flex items-center justify-center gap-2 uppercase tracking-widest"
              >
                Xem Thực Đơn <ChevronRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </motion.div>
      )}

      {step === 'menu' && (
        <div className="min-h-screen bg-[#1a3024] pb-48">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-[#1a3024]/95 backdrop-blur-lg border-b border-[#2d4f3c] px-4 py-3">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              <div className="flex flex-col">
                <h2 className="text-lg font-serif text-white tracking-tight leading-none">THÔN MÂY <span className="text-[#eab308] text-[10px] italic font-sans ml-1">COFFEE</span></h2>
                <div className="flex items-center gap-2 mt-1">
                  <button 
                    onClick={() => setStep('table')}
                    className="bg-[#eab308] text-[#1a3024] text-[8px] font-bold px-1.5 py-0.5 rounded uppercase active:scale-95 transition-transform"
                  >
                    Bàn {tableNumber} ✎
                  </button>
                  {totalAmount > 0 && (
                    <span className="text-[#eab308] text-[9px] font-black uppercase tracking-wider">
                      • {totalAmount.toLocaleString('vi-VN')}đ
                    </span>
                  )}
                </div>
              </div>
              <button 
                onClick={() => setShowHistory(true)}
                className="relative p-1.5 bg-[#244032] rounded-full border border-[#2d4f3c] active:scale-95 transition-transform"
              >
                <ShoppingCart className="w-4 h-4 text-[#eab308]" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-[#1a3024] text-[8px] font-bold px-1 py-0.5 rounded-full shadow-lg">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Sticky Categories */}
          <div className="sticky top-[60px] z-30 bg-[#1a3024]/95 backdrop-blur-md border-b border-[#2d4f3c]/50 px-4 py-2 shadow-lg">
            <div className="max-w-2xl mx-auto flex flex-col gap-2">
              {/* Main Type Toggle */}
              <div className="flex p-1 bg-[#244032] rounded-lg border border-[#2d4f3c]">
                <button 
                  onClick={() => {
                    setMenuType('drink');
                    setActiveCategory('Tất cả');
                  }}
                  className={`flex-1 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${menuType === 'drink' ? 'bg-[#eab308] text-[#1a3024]' : 'text-stone-500'}`}
                >
                  Đồ Uống
                </button>
                <button 
                  onClick={() => {
                    setMenuType('food');
                    setActiveCategory('Tất cả');
                  }}
                  className={`flex-1 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest transition-all ${menuType === 'food' ? 'bg-[#eab308] text-[#1a3024]' : 'text-stone-500'}`}
                >
                  Đồ Ăn
                </button>
              </div>

              {/* Sub Categories */}
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {(menuType === 'food' 
                  ? ["Tất cả", "Xiên & Chiên", "Khoai & Bánh", "Mì & Trứng", "Món Đặc Biệt", "Bánh Tráng", "Lai Rai"] 
                  : ["Tất cả", "Trà Sữa - Sữa Tươi", "Trà Trái Cây", "Kem Tươi", "Món Tuổi Thơ", "Nước Ép", "Soda", "Sữa Chua", "Nước Ngọt", "Cà Phê - Bạc Xỉu", "Trà Nóng", "Topping"]
                ).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-md whitespace-nowrap text-[9px] font-bold uppercase tracking-widest transition-all border ${
                      activeCategory === cat 
                      ? 'bg-[#eab308] text-[#1a3024] border-[#eab308] shadow-md' 
                      : 'bg-transparent text-stone-500 border-[#2d4f3c]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <main className="max-w-2xl mx-auto px-3 mt-4">
            {/* Menu Items - 2 Columns Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {filteredMenu.map(item => {
                const cartItem = cart.find(i => i.id === item.id);
                return (
                  <motion.div 
                    layout
                    key={item.id}
                    className="bg-[#244032] rounded-xl flex flex-col border border-[#2d4f3c] relative overflow-hidden shadow-sm"
                  >
                    <div className="relative aspect-square w-full bg-black">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover border-b border-[#2d4f3c]"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center border-b border-[#2d4f3c]">
                          <UtensilsCrossed className="w-8 h-8 text-stone-800" />
                        </div>
                      )}
                      {cartItem && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <span className="text-white font-black text-lg">x{cartItem.quantity}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-2 flex flex-col flex-1">
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-[10px] uppercase tracking-tight leading-tight line-clamp-2 min-h-[2.5em]">{item.name}</h3>
                        <p className="text-[7px] text-stone-500 mt-0.5 leading-tight line-clamp-1">{item.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[#eab308] font-black text-[13px]">{item.price.toLocaleString('vi-VN')}đ</span>
                        <div className="flex items-center gap-1">
                          {cartItem ? (
                            <div className="flex items-center bg-[#1a3024] rounded-md p-1 border border-[#2d4f3c]">
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="p-1.5 text-stone-400 hover:text-white"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-5 text-center text-[11px] font-bold text-white">{cartItem.quantity}</span>
                              <button 
                                onClick={() => addToCart(item)}
                                className="p-1.5 text-[#eab308] hover:text-white"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => addToCart(item)}
                              className="px-3 py-1.5 rounded-md bg-[#eab308] text-[#1a3024] text-[12px] font-black uppercase tracking-tighter hover:bg-white transition-all shadow-md"
                            >
                              + Thêm
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </main>

          {/* Cart Summary / Note */}
          <AnimatePresence>
            {cart.length > 0 && (
              <motion.div 
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                exit={{ y: 100 }}
                className="fixed bottom-0 left-0 right-0 z-40 bg-[#244032] border-t border-[#eab308]/30 p-3 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="max-w-2xl mx-auto">
                  {/* Individual Item Notes */}
                  <div className="max-h-32 overflow-y-auto mb-3 no-scrollbar space-y-1.5">
                    {cart.map(item => (
                      <div key={item.id} className="bg-[#1a3024] rounded-lg p-1.5 border border-[#2d4f3c]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[9px] font-bold text-white uppercase">{item.name} <span className="text-stone-500 font-normal">x{item.quantity}</span></span>
                          <button 
                            onClick={() => setEditingNoteId(editingNoteId === item.id ? null : item.id)}
                            className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded border ${item.note ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-[#eab308]/5 text-[#eab308] border-[#eab308]/20'}`}
                          >
                            {item.note ? 'Sửa ghi chú' : '+ Ghi chú'}
                          </button>
                        </div>
                        {editingNoteId === item.id && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <input 
                              autoFocus
                              value={item.note}
                              onChange={(e) => updateItemNote(item.id, e.target.value)}
                              placeholder="Ví dụ: ít ngọt, thêm đá..."
                              className="w-full bg-[#2d4f3c] border border-[#eab308]/20 rounded-md px-2 py-1 text-[9px] text-white focus:outline-none focus:border-[#eab308]"
                            />
                          </motion.div>
                        )}
                        {item.note && editingNoteId !== item.id && (
                          <p className="text-[8px] text-[#eab308] italic opacity-80">"{item.note}"</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <button 
                    onClick={submitOrder}
                    disabled={isSubmitting}
                    className="w-full py-3 bg-[#eab308] text-[#1a3024] rounded-xl font-black text-base flex items-center justify-center gap-2 shadow-xl hover:bg-white transition-all disabled:opacity-50 uppercase tracking-widest relative overflow-hidden"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        >
                          <Coffee className="w-4 h-4" />
                        </motion.div>
                        <span>Đang gửi & xác nhận...</span>
                      </div>
                    ) : (
                      <>Đặt món ngay <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* History Modal */}
      <AnimatePresence>
        {showHistory && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setShowHistory(false)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-2xl bg-[#1a3024] rounded-t-[32px] p-6 max-h-[85vh] overflow-y-auto no-scrollbar border-t border-[#eab308]/20"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-serif text-white uppercase tracking-tight">Lịch sử đặt món</h3>
                <button 
                  onClick={() => setShowHistory(false)}
                  className="p-2 bg-[#244032] rounded-full text-stone-400"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {orderHistory.length === 0 ? (
                <div className="py-20 text-center">
                  <ClipboardList className="w-16 h-16 text-stone-600 mx-auto mb-4 opacity-20" />
                  <p className="text-stone-500 text-sm">Bạn chưa có đơn hàng nào.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orderHistory.map((order, idx) => (
                    <div key={idx} className="bg-[#244032] rounded-2xl p-4 border border-[#2d4f3c]">
                      <div className="flex items-center justify-between mb-3 pb-3 border-b border-[#2d4f3c]">
                        <span className="text-[10px] font-bold text-[#eab308] uppercase tracking-widest">{order.time}</span>
                        <span className="text-sm font-black text-white">{order.total.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className="space-y-2">
                        {order.items.map((item, iIdx) => (
                          <div key={iIdx} className="flex justify-between text-[11px]">
                            <span className="text-stone-300">
                              {item.name} <span className="text-stone-500">x{item.quantity}</span>
                              {item.note && <span className="block text-[9px] text-[#eab308] italic">"{item.note}"</span>}
                            </span>
                            <span className="text-stone-400">{(item.price * item.quantity).toLocaleString('vi-VN')}đ</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => {
                      if(confirm("Bạn có chắc muốn xóa lịch sử?")) {
                        setOrderHistory([]);
                        localStorage.removeItem('thonmay_history');
                      }
                    }}
                    className="w-full py-3 text-[10px] font-bold text-red-400 uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
                  >
                    Xóa lịch sử
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {step === 'success' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center min-h-screen p-6 bg-[#1a3024] text-center"
        >
          <div className="p-8 bg-[#244032] rounded-full mb-8 border border-[#eab308]/20 shadow-2xl">
            <CheckCircle2 className="w-20 h-20 text-[#eab308]" />
          </div>
          <h1 className="text-3xl font-serif text-white mb-4 uppercase tracking-tighter">Đặt món thành công!</h1>
          
          <p className="text-[#eab308] font-black mb-10 max-w-xs text-[10px] uppercase tracking-widest leading-relaxed bg-[#eab308]/10 px-4 py-2 rounded-lg border border-[#eab308]/20">
            ( QUÝ KHÁCH VUI LÒNG KHÔNG CHUYỂN BÀN TRƯỚC KHI NHẬN NƯỚC )
          </p>
          
          <button 
            onClick={() => {
              setCart([]);
              setStep('menu');
            }}
            className="px-10 py-4 bg-[#eab308] text-[#1a3024] rounded-xl font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl"
          >
            Gọi thêm món mới
          </button>
          <div className="mt-auto pb-6 text-center">
        <div className="text-xs text-white/60 font-light tracking-wide">
          BÁO CÁO LỖI: <span className="text-white/80">Zalo: 0981083304</span>
          <br />
          <span className="text-white/80">Telegram: hoanganhhentai</span>
        </div>
        <div className="mt-2 text-[10px] text-white/40 font-light italic">
          Developed by Anh • THÔN MÂY COFFEE © 2026
        </div>
      </div>
        </motion.div>
      )}

      {step === 'menu' && (
        <div className="fixed bottom-0 left-0 right-0 pointer-events-none flex justify-center pb-2 opacity-20">
          <p className="text-[8px] text-stone-500 uppercase tracking-[0.3em]">Thôn Mây Coffee & Food</p>
        </div>
      )}
    </div>
  );
}
