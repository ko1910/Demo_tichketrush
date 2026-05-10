import { Check, QrCode, Home, Ticket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Success() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center p-4 md:p-6">
      <main className="w-full max-w-2xl bg-surface rounded-xl shadow-lg border border-outline-variant/30 overflow-hidden relative">
        
        {/* Success Header */}
        <div className="bg-surface-container-high pt-12 pb-8 px-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-[#10b981] rounded-full flex items-center justify-center mb-6 shadow-[0_8px_16px_rgba(16,185,129,0.25)]">
            <Check className="w-12 h-12 text-on-primary" strokeWidth={3} />
          </div>
          <h1 className="text-[32px] font-bold text-on-surface mb-2">Đặt vé thành công!</h1>
          <p className="text-[18px] text-on-surface-variant max-w-md mx-auto">
            Chúng tôi đã gửi email xác nhận và thông tin chi tiết đến bạn.
          </p>
        </div>

        {/* Ticket Details Bento Grid */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface">
          {/* Online Ticket Variant */}
          <div className="bg-surface-container-low rounded-lg p-6 flex flex-col items-center text-center border border-outline-variant/40 shadow-sm col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <QrCode className="w-6 h-6 text-primary" />
              <span className="text-[14px] font-semibold text-on-surface">Vé Điện Tử</span>
            </div>
            
            {/* Mock QR Code Image */}
            <div className="w-48 h-48 bg-white p-2 rounded-lg border border-outline-variant/50 shadow-sm mb-4">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                alt="Mã QR" 
                className="w-full h-full object-cover" 
              />
            </div>
            
            <div className="text-[24px] font-bold text-on-surface tracking-widest bg-surface-variant px-6 py-2 rounded-full mb-2">
              TR-8492-XKL
            </div>
            <p className="text-[12px] font-medium text-outline">Quét mã này tại cổng soát vé</p>
          </div>

          {/* Order Summary */}
          <div className="bg-surface-container rounded-lg p-4 border border-outline-variant/20 col-span-1 md:col-span-2 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-col items-center sm:items-start">
              <span className="text-[12px] font-medium text-outline">Sự kiện</span>
              <span className="text-[16px] font-semibold text-on-surface text-center sm:text-left">Lễ Hội Âm Nhạc Mùa Hè 2024</span>
            </div>
            <div className="flex flex-col text-center sm:text-right w-full sm:w-auto">
              <span className="text-[12px] font-medium text-outline">Tổng thanh toán</span>
              <span className="text-[24px] font-bold text-primary">1,500,000 đ</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-8 pb-8 pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center bg-surface border-t border-outline-variant/20">
          <button 
            onClick={() => navigate('/')}
            className="w-full sm:w-auto px-8 py-3 rounded-lg border border-outline text-[14px] font-semibold text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Về trang chủ
          </button>
          <button 
            onClick={() => navigate('/seat-selection/1')}
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-primary text-on-primary text-[14px] font-semibold hover:bg-primary/90 transition-transform active:scale-[0.98] shadow-sm hover:shadow-md flex items-center justify-center gap-2"
          >
            <Ticket className="w-5 h-5" />
            Xem vé của tôi
          </button>
        </div>
      </main>
    </div>
  );
}
