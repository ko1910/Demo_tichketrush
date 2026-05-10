import { Clock, MapPin, ChevronRight, ConfirmationNumber } from 'lucide-react';
import { TopNav } from '../components/TopNav';
import { BottomNav } from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="pb-24 md:pb-0 min-h-screen flex flex-col">
      <TopNav showNotifications={true} />
      
      <main className="max-w-[1280px] w-full mx-auto px-4 md:px-6 py-6 md:py-8 grid gap-6 md:gap-8 flex-grow">
        {/* Banner Section */}
        <section className="w-full relative rounded-xl overflow-hidden shadow-sm border border-outline-variant/30 group cursor-pointer" onClick={() => navigate('/event/1')}>
          <div className="aspect-video md:aspect-[21/9] w-full bg-surface-container-high relative">
            <img 
              src="https://images.unsplash.com/photo-1540039155732-d68f1c4dd187?w=1600&auto=format&fit=crop" 
              alt="The Eras Tour"
              className="w-full h-full object-cover absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 w-full md:w-2/3">
              <span className="inline-block bg-secondary-container text-on-secondary-container text-[14px] font-semibold px-3 py-1 rounded-full mb-2 shadow-sm">
                HOT EVENT
              </span>
              <h2 className="text-[28px] md:text-[48px] font-bold text-on-primary mb-1 leading-tight tracking-tight">
                The Eras Tour 2024
              </h2>
              <p className="text-[16px] text-surface-bright/90 mb-4 line-clamp-2 md:line-clamp-none">
                Experience the musical journey of a lifetime. Tickets selling out fast.
              </p>
              <button className="bg-primary text-on-primary text-[14px] font-semibold px-6 py-2 rounded-lg hover:scale-105 transition-transform shadow-md flex items-center gap-2">
                Buy Tickets <Clock className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
            <button className="snap-start shrink-0 bg-primary text-on-primary text-[14px] font-semibold px-4 py-2 rounded-full shadow-sm hover:scale-105 transition-transform">
              Tất cả
            </button>
            <button className="snap-start shrink-0 bg-surface text-on-surface text-[14px] font-semibold px-4 py-2 rounded-full border border-outline-variant hover:bg-surface-container-low transition-colors">
              Âm nhạc
            </button>
            <button className="snap-start shrink-0 bg-surface text-on-surface text-[14px] font-semibold px-4 py-2 rounded-full border border-outline-variant hover:bg-surface-container-low transition-colors">
              Thể thao
            </button>
            <button className="snap-start shrink-0 bg-surface text-on-surface text-[14px] font-semibold px-4 py-2 rounded-full border border-outline-variant hover:bg-surface-container-low transition-colors">
              Sân khấu
            </button>
          </div>
        </section>

        {/* Event List */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-[24px] font-bold text-on-background">Đang mở bán</h3>
            <a href="#" className="text-[14px] font-semibold text-primary hover:underline flex items-center">
              Xem thêm <ChevronRight className="w-[18px] h-[18px]" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {/* Card 1 */}
            <div onClick={() => navigate('/event/1')} className="bg-surface rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col h-full group">
              <div className="relative aspect-video bg-surface-container-high w-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1470229722913-7c092bb45428?w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt="Neon Nights Festival 2024" 
                />
                <div className="absolute top-2 left-2 bg-surface/90 backdrop-blur-md rounded-lg p-2 shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center min-w-[48px]">
                  <span className="text-[12px] text-error font-bold uppercase tracking-wider">TH 10</span>
                  <span className="text-[24px] font-bold text-on-surface leading-none mt-1">15</span>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-[24px] font-semibold text-on-background line-clamp-2 mb-2 group-hover:text-primary transition-colors">Neon Nights Festival 2024</h4>
                <div className="space-y-1 mb-4 flex-grow">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Clock className="w-[18px] h-[18px] shrink-0 mt-[2px]" />
                    <span className="text-[16px]">19:00, 15 Thg 10</span>
                  </div>
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <MapPin className="w-[18px] h-[18px] shrink-0 mt-[2px]" />
                    <span className="text-[16px] line-clamp-1">Sân vận động Mỹ Đình, Hà Nội</span>
                  </div>
                </div>
                <div className="flex items-end justify-between border-t border-outline-variant/20 pt-2 mt-auto">
                  <div>
                    <span className="text-[12px] text-on-surface-variant block">Giá vé từ</span>
                    <span className="text-[24px] font-bold text-primary">500.000đ</span>
                  </div>
                  <button className="bg-secondary-container text-on-secondary-container text-[14px] font-semibold px-2 py-1 rounded hover:bg-secondary hover:text-on-secondary transition-colors">
                    Mua ngay
                  </button>
                </div>
              </div>
            </div>

            {/* Additional cards could be mapped here */}
             <div onClick={() => navigate('/event/1')} className="bg-surface rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col h-full group">
              <div className="relative aspect-video bg-surface-container-high w-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt="Chung Kết" 
                />
                <div className="absolute top-2 left-2 bg-surface/90 backdrop-blur-md rounded-lg p-2 shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center min-w-[48px]">
                  <span className="text-[12px] text-error font-bold uppercase tracking-wider">TH 11</span>
                  <span className="text-[24px] font-bold text-on-surface leading-none mt-1">02</span>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-[24px] font-semibold text-on-background line-clamp-2 mb-2 group-hover:text-primary transition-colors">Chung Kết Cup Quốc Gia</h4>
                <div className="space-y-1 mb-4 flex-grow">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Clock className="w-[18px] h-[18px] shrink-0 mt-[2px]" />
                    <span className="text-[16px]">18:30, 02 Thg 11</span>
                  </div>
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <MapPin className="w-[18px] h-[18px] shrink-0 mt-[2px]" />
                    <span className="text-[16px] line-clamp-1">Sân vận động Thống Nhất, TP.HCM</span>
                  </div>
                </div>
                <div className="flex items-end justify-between border-t border-outline-variant/20 pt-2 mt-auto">
                  <div>
                    <span className="text-[12px] text-on-surface-variant block">Giá vé từ</span>
                    <span className="text-[24px] font-bold text-primary">250.000đ</span>
                  </div>
                  <button className="bg-secondary-container text-on-secondary-container text-[14px] font-semibold px-2 py-1 rounded hover:bg-secondary hover:text-on-secondary transition-colors">
                    Mua ngay
                  </button>
                </div>
              </div>
            </div>
            
             <div onClick={() => navigate('/event/1')} className="bg-surface rounded-xl border border-outline-variant/30 overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col h-full group">
              <div className="relative aspect-video bg-surface-container-high w-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1507676184212-d0330a156f97?w=800&auto=format&fit=crop" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt="Hồ Thiên Nga" 
                />
                <div className="absolute top-2 left-2 bg-surface/90 backdrop-blur-md rounded-lg p-2 shadow-sm border border-outline-variant/20 flex flex-col items-center justify-center min-w-[48px]">
                  <span className="text-[12px] text-error font-bold uppercase tracking-wider">TH 11</span>
                  <span className="text-[24px] font-bold text-on-surface leading-none mt-1">20</span>
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-[24px] font-semibold text-on-background line-clamp-2 mb-2 group-hover:text-primary transition-colors">Hồ Thiên Nga - Ballet Nga</h4>
                <div className="space-y-1 mb-4 flex-grow">
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <Clock className="w-[18px] h-[18px] shrink-0 mt-[2px]" />
                    <span className="text-[16px]">20:00, 20 Thg 11</span>
                  </div>
                  <div className="flex items-start gap-2 text-on-surface-variant">
                    <MapPin className="w-[18px] h-[18px] shrink-0 mt-[2px]" />
                    <span className="text-[16px] line-clamp-1">Nhà Hát Lớn Hà Nội</span>
                  </div>
                </div>
                <div className="flex items-end justify-between border-t border-outline-variant/20 pt-2 mt-auto">
                  <div>
                    <span className="text-[12px] text-on-surface-variant block">Giá vé từ</span>
                    <span className="text-[24px] font-bold text-primary">1.200.000đ</span>
                  </div>
                  <button className="bg-secondary-container text-on-secondary-container text-[14px] font-semibold px-2 py-1 rounded hover:bg-secondary hover:text-on-secondary transition-colors">
                    Mua ngay
                  </button>
                </div>
              </div>
            </div>
            
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
