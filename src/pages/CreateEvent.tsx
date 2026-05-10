import { ArrowLeft, CloudUpload, Calendar, Clock, X, Plus, PlusCircle, Check, Lock, Receipt, Rocket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CreateEvent() {
  const navigate = useNavigate();

  return (
    <div className="bg-background font-body-md text-on-surface antialiased min-h-screen relative pb-[80px]">
      <header className="w-full top-0 sticky bg-surface shadow-sm z-50">
        <div className="flex items-center justify-between px-4 py-2 w-full">
          <button onClick={() => navigate('/')} className="active:scale-95 transition-transform hover:bg-surface-container-high transition-colors p-2 rounded-full cursor-pointer">
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="text-[24px] font-bold text-primary tracking-tight">TicketRush</h1>
          <div className="w-10"></div>
        </div>
        {/* Progress Stepper */}
        <div className="w-full h-1 bg-surface-variant">
          <div className="w-full h-full bg-primary"></div>
        </div>
      </header>

      <main className="w-full max-w-[600px] mx-auto flex flex-col gap-8 p-4 pt-8">
        <div className="flex justify-between items-end mb-2">
          <h1 className="text-[32px] font-bold text-on-surface">Tạo mới sự kiện</h1>
        </div>

        {/* Step 1 & 2 */}
        <section className="flex flex-col gap-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-4 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary/30"></div>
          <h2 className="text-[24px] font-bold text-on-surface border-b border-surface-variant pb-2">Bước 1 & 2: Cơ bản & Thời gian</h2>
          
          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold text-on-surface">Tên sự kiện *</label>
            <input type="text" placeholder="VD: Đêm nhạc Mùa Thu" className="w-full bg-surface border border-outline rounded-lg px-2 py-2 text-[16px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[14px] font-semibold text-on-surface">Mô tả sự kiện</label>
            <textarea placeholder="Chia sẻ những điểm nổi bật về sự kiện của bạn..." rows={3} className="w-full bg-surface border border-outline rounded-lg px-2 py-2 text-[16px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"></textarea>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[14px] font-semibold text-on-surface">Tải Banner (Tỷ lệ 16:9)</span>
            <div className="w-full aspect-video border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer relative overflow-hidden group">
              <CloudUpload className="text-outline w-10 h-10 mb-2 group-hover:scale-110 transition-transform relative z-10" />
              <span className="text-[14px] font-semibold text-primary relative z-10">Nhấn để tải ảnh lên</span>
              <span className="text-[12px] font-medium text-on-surface-variant mt-1 relative z-10">PNG, JPG tối đa 5MB</span>
            </div>
          </div>

          {/* Time & Tickets */}
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-semibold text-on-surface">Ngày bắt đầu</label>
              <div className="relative">
                <input type="date" className="w-full bg-surface border border-outline rounded-lg px-2 pr-10 py-2 text-[16px] focus:outline-none focus:ring-2 focus:ring-primary appearance-none" />
                <Calendar className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-outline pointer-events-none" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-semibold text-on-surface">Giờ bắt đầu</label>
              <div className="relative">
                <input type="time" defaultValue="19:00" className="w-full bg-surface border border-outline rounded-lg px-2 pr-10 py-2 text-[16px] focus:outline-none focus:ring-2 focus:ring-primary appearance-none" />
                <Clock className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 text-outline pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <span className="text-[14px] font-semibold text-on-surface">Các hạng vé</span>
            <div className="bg-surface rounded-lg border border-outline-variant p-2 flex flex-col gap-2 relative group hover:shadow-sm transition-shadow">
              <button className="absolute top-2 right-2 text-outline hover:text-error transition-colors">
                <X className="w-5 h-5" />
              </button>
              <input type="text" defaultValue="Vé Phổ Thông (GA)" className="pr-8 bg-transparent border-none p-0 text-[14px] font-semibold text-on-surface focus:ring-0 focus:outline-none" />
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-on-surface-variant">Số lượng</span>
                  <input type="number" defaultValue="500" className="w-full bg-surface-bright border border-outline rounded-lg px-2 py-1.5 text-[16px] focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-on-surface-variant">Giá tiền (VNĐ)</span>
                  <input type="text" defaultValue="350.000" className="w-full bg-surface-bright border border-outline rounded-lg px-2 py-1.5 text-[16px] text-right focus:ring-2 focus:ring-primary focus:outline-none" />
                </div>
              </div>
            </div>
            <button className="w-full mt-2 py-2 border border-primary text-primary rounded-lg text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors">
              <Plus className="w-5 h-5" /> Thêm hạng vé
            </button>
          </div>
        </section>

        {/* Step 3 */}
        <section className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
          <div className="mb-4">
            <h2 className="text-[24px] font-bold text-on-surface">Bước 3: Quyền riêng tư</h2>
            <p className="text-[16px] text-on-surface-variant mt-1">Cấu hình hiển thị và tin nhắn phản hồi</p>
          </div>
          <div className="flex flex-col gap-2 mb-6">
            <label className="flex items-start gap-2 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low cursor-pointer transition-colors">
              <input type="radio" name="privacy" value="public" defaultChecked className="mt-1" />
              <div className="flex flex-col">
                <span className="text-[16px] font-medium text-on-surface">Công khai</span>
                <span className="text-[12px] font-medium text-on-surface-variant">Sự kiện hiển thị trên Marketplace và ai cũng có thể tìm thấy.</span>
              </div>
            </label>
            <label className="flex items-start gap-2 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low cursor-pointer transition-colors">
              <input type="radio" name="privacy" value="private" className="mt-1" />
              <div className="flex flex-col">
                <span className="text-[16px] font-medium text-on-surface">Riêng tư</span>
                <span className="text-[12px] font-medium text-on-surface-variant">Chỉ những người có link mới có thể xem và đăng ký.</span>
              </div>
            </label>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[14px] font-semibold text-on-surface">Tin nhắn xác nhận</label>
            <textarea rows={4} placeholder="Nhập tin nhắn sẽ gửi cho người tham gia sau khi đăng ký..." className="w-full rounded-lg border-outline-variant bg-surface-container-lowest text-[16px] focus:ring-1 focus:ring-primary p-2"></textarea>
          </div>
        </section>

        {/* Step 4 */}
        <section className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-secondary-container"></div>
          <div className="mb-4">
            <h2 className="text-[24px] font-bold text-on-surface">Bước 4: Form đăng ký</h2>
            <p className="text-[16px] text-on-surface-variant mt-1">Chọn các trường thông tin yêu cầu người tham gia điền</p>
          </div>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 p-2 rounded-lg border border-primary-fixed bg-surface-container cursor-not-allowed">
              <input type="checkbox" defaultChecked disabled className="opacity-70" />
              <span className="text-[16px] text-on-surface">CCCD / Passport (Mặc định bắt buộc)</span>
            </label>
            <label className="flex items-center gap-2 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low cursor-pointer">
              <input type="checkbox" defaultChecked />
              <span className="text-[16px] text-on-surface">Họ và Tên</span>
            </label>
            <label className="flex items-center gap-2 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low cursor-pointer">
              <input type="checkbox" defaultChecked />
              <span className="text-[16px] text-on-surface">Số điện thoại</span>
            </label>
            <label className="flex items-center gap-2 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low cursor-pointer">
              <input type="checkbox" />
              <span className="text-[16px] text-on-surface">Địa chỉ Email</span>
            </label>
          </div>
          <button className="mt-2 text-[14px] font-semibold text-primary flex items-center gap-1 hover:text-primary-container p-2">
            <PlusCircle className="w-5 h-5" /> Thêm trường tùy chỉnh
          </button>
        </section>

        {/* Step 5 */}
        <section className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-tertiary-container"></div>
          <div className="mb-4">
            <h2 className="text-[24px] font-bold text-on-surface">Bước 5: Thanh toán & Hóa đơn</h2>
          </div>
          <h3 className="text-[14px] font-semibold text-on-surface mb-2 flex items-center gap-2">
            <Lock className="w-5 h-5 text-outline" /> Thông tin nhận tiền
          </h3>
          <div className="flex flex-col gap-2 mb-6">
             <input type="text" placeholder="Ngân hàng" className="w-full rounded-lg border border-outline-variant p-2 text-[16px] focus:border-primary focus:ring-1" />
             <input type="text" placeholder="Số tài khoản" className="w-full rounded-lg border border-outline-variant p-2 text-[16px] focus:border-primary focus:ring-1" />
             <input type="text" placeholder="Chủ tài khoản" defaultValue="VIET NAM ENTERTAINMENT JSC" className="w-full rounded-lg border border-outline-variant p-2 text-[16px] focus:border-primary focus:ring-1" />
          </div>

          <hr className="border-outline-variant mb-6" />
          
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[14px] font-semibold text-on-surface flex items-center gap-2">
              <Receipt className="w-5 h-5 text-outline" /> Hóa đơn đỏ (VAT)
            </h3>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          <div className="flex flex-col gap-2">
            <input type="text" placeholder="Mã số thuế" className="w-full rounded-lg border border-outline-variant p-2 text-[16px]" />
            <input type="text" placeholder="Địa chỉ công ty" className="w-full rounded-lg border border-outline-variant p-2 text-[16px]" />
          </div>
        </section>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md border-t border-outline-variant p-4 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-[600px] mx-auto flex gap-2">
          <button className="flex-1 px-4 py-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-[14px] font-semibold hover:bg-surface-container-low transition-colors active:scale-95 text-center text-on-surface">
            Lưu nháp
          </button>
          <button className="flex-[2] px-4 py-3 rounded-lg bg-secondary-container text-on-secondary-container text-[14px] font-semibold hover:opacity-90 transition-opacity active:scale-95 shadow-sm text-center flex items-center justify-center gap-2">
            Hoàn tất & Xuất bản sự kiện
            <Rocket className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
