import { useState } from 'react';
import { Calendar, MapPin, Timer, ArrowRight, AlertTriangle } from 'lucide-react';
import { TopNav } from '../components/TopNav';
import { useNavigate } from 'react-router-dom';

export default function SeatSelection() {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(true);

  // Seat map generator simplified for demo
  const renderRow = (count: number, statuses: string[]) => {
    return Array.from({ length: count }).map((_, i) => {
      let bgClass = "bg-outline-variant";
      let cursor = "cursor-pointer hover:scale-105";
      
      const status = statuses[i];
      if (status === 'held') {
        bgClass = "bg-outline";
        cursor = "cursor-not-allowed";
      } else if (status === 'sold') {
        bgClass = "bg-error";
        cursor = "cursor-not-allowed";
      } else if (status === 'resale') {
        bgClass = "bg-secondary-container";
      } else if (status === 'selected') {
        bgClass = "bg-primary ring-2 ring-primary-container ring-offset-1";
      }

      return (
        <div 
          key={i} 
          className={`w-6 h-6 rounded-full shadow-sm ${bgClass} ${cursor} transition-transform relative group relative`}
        >
          {status === 'resale' && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-50 bg-inverse-surface text-on-secondary text-[12px] p-2 rounded whitespace-nowrap shadow-lg">
              Row 1, Seat {i + 1}<br/>
              <span className="font-bold text-secondary-fixed">Resale: 2,500,000₫</span>
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen pb-32">
      <TopNav showBack={true} />
      
      <main className="max-w-[1280px] mx-auto px-4 md:px-6 py-6">
        {/* Event Header Info */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-variant pb-4">
          <div>
            <h2 className="text-[24px] font-bold text-on-background mb-1">Taylor Swift | The Eras Tour</h2>
            <p className="text-[16px] text-on-surface-variant flex items-center gap-1">
              <Calendar className="w-[18px] h-[18px]" /> 24 Mar 2024, 19:30
            </p>
            <p className="text-[16px] text-on-surface-variant flex items-center gap-1 mt-1">
              <MapPin className="w-[18px] h-[18px]" /> My Dinh National Stadium
            </p>
          </div>
          <div className="bg-surface-container rounded-lg p-2 inline-flex items-center gap-2 w-fit">
            <Timer className="w-5 h-5 text-primary" />
            <span className="text-[14px] font-semibold text-on-surface">Time remaining: 14:59</span>
          </div>
        </div>

        {/* Stage Representation */}
        <div className="w-full flex justify-center mb-8">
          <div className="w-full max-w-2xl h-16 bg-surface-variant rounded-b-full flex items-center justify-center shadow-inner relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-high opacity-50"></div>
            <span className="text-[24px] font-bold text-outline relative z-10">STAGE</span>
          </div>
        </div>

        {/* Seatmap Canvas */}
        <div className="w-full overflow-x-auto pb-6 touch-pan-x touch-pan-y">
          <div className="min-w-[600px] flex flex-col gap-6 items-center">
            {/* Section A */}
            <div className="text-center">
              <h3 className="text-[14px] font-semibold text-on-surface-variant mb-2">VIP Section A</h3>
              <div className="grid grid-cols-[repeat(15,24px)] gap-1 justify-center mb-1">
                {renderRow(15, ['free', 'free', 'free', 'held', 'sold', 'sold', 'resale', 'resale', 'selected', 'selected', 'free', 'free', 'free', 'free', 'free'])}
              </div>
              <div className="grid grid-cols-[repeat(15,24px)] gap-1 justify-center">
                {renderRow(15, ['sold', 'sold', 'sold', 'free', 'free', 'free', 'free', 'free', 'free', 'resale', 'held', 'held', 'sold', 'sold', 'sold'])}
              </div>
            </div>

            {/* Section B */}
            <div className="text-center mt-6">
              <h3 className="text-[14px] font-semibold text-on-surface-variant mb-2">GA Section B</h3>
              <div className="grid grid-cols-[repeat(15,24px)] gap-1 justify-center">
                {renderRow(15, Array(15).fill('free'))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Legend Bar */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-surface border border-surface-variant shadow-sm rounded-full px-4 py-2 z-30 hidden md:flex gap-4 items-center">
        <div className="flex items-center gap-1 text-[12px] font-medium text-on-surface">
          <div className="w-3 h-3 rounded-full bg-outline-variant"></div> Trống
        </div>
        <div className="flex items-center gap-1 text-[12px] font-medium text-on-surface">
          <div className="w-3 h-3 rounded-full bg-outline"></div> Đang giữ chỗ
        </div>
        <div className="flex items-center gap-1 text-[12px] font-medium text-on-surface">
          <div className="w-3 h-3 rounded-full bg-error"></div> Đã bán
        </div>
        <div className="flex items-center gap-1 text-[12px] font-medium text-on-surface">
          <div className="w-3 h-3 rounded-full bg-secondary-container"></div> Pass lại
        </div>
        <div className="flex items-center gap-1 text-[12px] font-medium text-on-surface">
          <div className="w-3 h-3 rounded-full bg-primary"></div> Đang chọn
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div 
          className="fixed top-32 right-4 md:right-6 bg-error-container border border-error text-on-error-container px-4 py-2 rounded-lg shadow-lg z-50 flex items-start gap-2 max-w-sm cursor-pointer hover:opacity-80"
          onClick={() => setShowToast(false)}
        >
          <AlertTriangle className="w-5 h-5 text-error mt-0.5 shrink-0" />
          <div>
            <p className="text-[14px] font-semibold">Ghế không khả dụng</p>
            <p className="text-[12px] mt-1 text-on-error-container/80">Rất tiếc, ghế này vừa được người khác nhanh tay chọn mất!</p>
          </div>
        </div>
      )}

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 w-full bg-surface border-t border-surface-variant shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-50 p-4">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start w-full md:w-auto">
            <span className="text-[12px] text-on-surface-variant uppercase tracking-wider font-medium">Đã chọn: 2 ghế</span>
            <span className="text-[24px] font-bold text-on-surface leading-tight">4,000,000₫</span>
            <span className="text-[12px] text-on-surface-variant">VIP Section A (Row 1, Seat 9-10)</span>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full md:w-auto bg-secondary-container hover:bg-secondary text-on-secondary rounded-lg px-8 py-3 text-[14px] font-semibold transition-transform active:scale-95 shadow-sm flex justify-center items-center gap-2"
          >
            Tiếp tục thanh toán
            <ArrowRight className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
