import { AlertTriangle, Hourglass, Calendar, MapPin, Lock, MoreVertical, CheckCheck, Info, UserRound, Phone, Send } from 'lucide-react';
import { TopNav } from '../components/TopNav';
import { BottomNav } from '../components/BottomNav';

export default function ResaleTransaction() {
  return (
    <div className="bg-background text-on-background min-h-screen font-body-md selection:bg-primary-container selection:text-on-primary-container pb-[80px]">
      <TopNav showBack={true} />

      <main className="max-w-[1280px] mx-auto px-4 md:px-6 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: Ticket Info & Warnings */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Warning Banner */}
          <div className="bg-error-container text-on-error-container p-4 rounded-lg border border-error/20 flex gap-2 items-start">
            <AlertTriangle className="w-5 h-5 text-error shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-error mb-1">Cảnh báo quan trọng</p>
              <p className="text-[14px] text-on-error-container">
                Lưu ý: Nếu vé vật lý đã được gửi cho bạn, bạn phải tự chịu phí ship cho người mua mới. Hành vi gian lận sẽ bị xử lý pháp lý dựa trên CCCD.
              </p>
            </div>
          </div>

          {/* System Notice */}
          <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant flex gap-2 items-center shadow-sm">
            <Hourglass className="w-5 h-5 text-primary shrink-0 animate-pulse" />
            <p className="text-[16px] text-on-surface">Vui lòng chờ Admin xác nhận thanh toán để cấp mã mới.</p>
          </div>

          {/* Ticket Details Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow relative">
            {/* Status Badge */}
            <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[12px] font-semibold z-10">
              Đang Giao Dịch
            </div>
            <img 
              src="https://images.unsplash.com/photo-1540039155732-d68f1c4dd187?w=800&auto=format&fit=crop" 
              className="w-full h-48 object-cover" 
              alt="Event" 
            />
            <div className="p-6">
              <h2 className="text-[24px] font-bold text-on-surface mb-2">THE ERAS TOUR - VIETNAM</h2>
              <p className="text-[16px] text-on-surface-variant flex items-center gap-1 mb-4">
                <Calendar className="w-4 h-4" /> 24 Oct 2024
                <span className="mx-2">•</span>
                <MapPin className="w-4 h-4" /> Sân vận động Mỹ Đình
              </p>
              
              <div className="grid grid-cols-2 gap-2 mb-6 bg-surface-container p-2 rounded-lg">
                <div>
                  <p className="text-[12px] text-on-surface-variant mb-1 uppercase tracking-wider font-semibold">Khu Vực</p>
                  <p className="text-[14px] font-semibold text-on-surface">VIP A - Standing</p>
                </div>
                <div>
                  <p className="text-[12px] text-on-surface-variant mb-1 uppercase tracking-wider font-semibold">Giá Pass</p>
                  <p className="text-[14px] font-semibold text-primary">5,500,000 VND</p>
                </div>
              </div>

              {/* Blurred QR Code Section */}
              <div className="flex flex-col items-center justify-center p-4 bg-surface-variant rounded-lg border border-dashed border-outline-variant relative overflow-hidden">
                <div className="absolute inset-0 backdrop-blur-md bg-surface/50 z-10 flex flex-col items-center justify-center">
                  <Lock className="w-6 h-6 text-on-surface-variant mb-2" />
                  <p className="text-[14px] font-semibold text-on-surface-variant text-center px-4">
                    Mã QR cũ đã bị ẩn để bảo mật.<br/>Mã mới sẽ được cấp sau khi hoàn tất.
                  </p>
                </div>
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                  alt="QR Code" 
                  className="w-32 h-32 opacity-20 filter blur-sm" 
                />
              </div>
            </div>
          </div>

          {/* Support Button */}
          <button className="w-full py-3 px-4 rounded-lg border border-outline text-on-surface text-[14px] font-semibold hover:bg-surface-container-low active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-auto">
            <Phone className="w-5 h-5" />
            Liên hệ hỗ trợ Admin
          </button>
        </div>

        {/* Right Column: Chat Interface */}
        <div className="lg:col-span-7 flex flex-col bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden h-[600px] lg:h-auto">
          {/* Chat Header */}
          <div className="bg-surface p-4 border-b border-outline-variant flex items-center justify-between z-10 shadow-[0_2px_4px_-1px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[24px] font-bold">
                N
              </div>
              <div>
                <h3 className="text-[14px] font-semibold text-on-surface">Nguyễn Văn Mua</h3>
                <p className="text-[12px] text-primary flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-primary inline-block"></span> Đang trực tuyến
                </p>
              </div>
            </div>
            <button className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Area */}
          <div className="flex-1 p-4 overflow-y-auto bg-surface-container-low/50 flex flex-col gap-4">
            <div className="flex items-center justify-center my-2">
              <span className="text-[12px] text-outline bg-surface px-3 py-1 rounded-full border border-outline-variant">Hôm nay</span>
            </div>

            {/* Message: Buyer */}
            <div className="flex gap-2 self-start max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[12px] font-bold shrink-0 mt-auto">
                N
              </div>
              <div className="bg-surface text-on-surface p-3 rounded-2xl rounded-bl-none shadow-sm border border-outline-variant/50">
                <p className="text-[14px]">Chào bạn, mình đã ck cho hệ thống rồi nhé. Chờ admin duyệt thôi.</p>
                <p className="text-[10px] text-outline mt-1 text-right">10:45 AM</p>
              </div>
            </div>

            {/* Message: Seller (You) */}
            <div className="flex gap-2 self-end max-w-[85%] flex-row-reverse">
              <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-[12px] font-bold shrink-0 mt-auto">
                B
              </div>
              <div className="bg-primary text-on-primary p-3 rounded-2xl rounded-br-none shadow-sm">
                <p className="text-[14px]">Ok bạn, mình cũng đang thấy thông báo chờ duyệt rồi. Vé này là e-ticket nên chắc nhanh thôi.</p>
                <p className="text-[10px] text-primary-fixed-dim mt-1 text-right flex items-center justify-end gap-1">
                  10:48 AM
                  <CheckCheck className="w-3 h-3" />
                </p>
              </div>
            </div>

            {/* Message: Buyer */}
            <div className="flex gap-2 self-start max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[12px] font-bold shrink-0 mt-auto">
                N
              </div>
              <div className="bg-surface text-on-surface p-3 rounded-2xl rounded-bl-none shadow-sm border border-outline-variant/50">
                <p className="text-[14px]">Cảm ơn b nha, tìm mãi mới được vé khu này :D</p>
                <p className="text-[10px] text-outline mt-1 text-right">10:50 AM</p>
              </div>
            </div>

            {/* System Message */}
            <div className="flex justify-center my-2">
              <div className="bg-surface-variant text-on-surface-variant px-4 py-2 rounded-lg border border-outline-variant/50 text-[12px] text-center max-w-[80%] flex items-center gap-2">
                <Info className="w-4 h-4 shrink-0" />
                Giao dịch đang được xử lý. Không chia sẻ thông tin cá nhân tại đây.
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-2 bg-surface border-t border-outline-variant flex items-center gap-2">
            <input 
              type="text" 
              placeholder="Nhập tin nhắn..." 
              className="flex-1 bg-surface-container-low border-none rounded-full py-2 px-4 focus:ring-2 focus:ring-primary text-on-surface text-[14px] placeholder:text-outline"
            />
            <button className="w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center hover:bg-primary/90 active:scale-[95%] transition-all shrink-0 shadow-sm">
              <Send className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
