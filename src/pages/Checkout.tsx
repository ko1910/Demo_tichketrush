import { useState } from 'react';
import { TopNav } from '../components/TopNav';
import { ArrowRight, QrCode, Truck, MapPin, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const navigate = useNavigate();
  const [deliveryMethod, setDeliveryMethod] = useState<'online' | 'physical'>('physical');

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      {/* Progress Stepper */}
      <div className="w-full h-1 bg-surface-variant fixed top-0 left-0 z-50">
        <div className="h-full bg-primary w-1/2 transition-all duration-300"></div>
      </div>

      <TopNav showBack={true} />

      <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Forms Column */}
          <div className="md:col-span-8 space-y-6">
            
            {/* Buyer Information Card */}
            <section className="bg-surface-container-lowest border border-surface-variant rounded-xl shadow-sm p-6">
              <h2 className="text-[24px] font-bold text-on-surface mb-6">Thông tin người mua</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">Họ và tên *</label>
                  <input 
                    type="text" 
                    placeholder="Nhập họ và tên đầy đủ"
                    className="w-full bg-surface-bright border border-outline-variant text-on-surface text-[16px] rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">Email *</label>
                  <input 
                    type="email" 
                    placeholder="example@email.com"
                    className="w-full bg-surface-bright border border-outline-variant text-on-surface text-[16px] rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-on-surface-variant mb-1">Số điện thoại *</label>
                  <input 
                    type="tel" 
                    placeholder="09xx xxx xxx"
                    className="w-full bg-surface-bright border border-outline-variant text-on-surface text-[16px] rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Method Card */}
            <section className="bg-surface-container-lowest border border-surface-variant rounded-xl shadow-sm p-6">
              <h2 className="text-[24px] font-bold text-on-surface mb-6">Hình thức nhận vé</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Online Toggle */}
                <label className="cursor-pointer">
                  <input 
                    type="radio" 
                    name="ticketType" 
                    value="online" 
                    className="peer sr-only"
                    checked={deliveryMethod === 'online'}
                    onChange={() => setDeliveryMethod('online')}
                  />
                  <div className="p-4 rounded-xl border border-outline-variant bg-surface-bright hover:bg-surface-container-low transition-colors peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-on-primary-fixed flex items-start gap-3">
                    <QrCode className={`w-6 h-6 mt-0.5 ${deliveryMethod === 'online' ? 'text-primary' : 'text-outline-variant'}`} />
                    <div>
                      <h3 className="text-[14px] font-semibold">Vé Online</h3>
                      <p className="text-[12px] text-on-surface-variant mt-1">Gửi qua email dưới dạng mã QR.</p>
                    </div>
                  </div>
                </label>

                {/* Physical Toggle */}
                <label className="cursor-pointer">
                  <input 
                    type="radio" 
                    name="ticketType" 
                    value="physical" 
                    className="peer sr-only"
                    checked={deliveryMethod === 'physical'}
                    onChange={() => setDeliveryMethod('physical')}
                  />
                  <div className="p-4 rounded-xl border border-outline-variant bg-surface-bright hover:bg-surface-container-low transition-colors peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-on-primary-fixed flex items-start gap-3">
                    <Truck className={`w-6 h-6 mt-0.5 ${deliveryMethod === 'physical' ? 'text-primary' : 'text-outline-variant'}`} />
                    <div>
                      <h3 className="text-[14px] font-semibold">Vé Vật lý</h3>
                      <p className="text-[12px] text-on-surface-variant mt-1">Giao thẻ cứng đến địa chỉ của bạn.</p>
                    </div>
                  </div>
                </label>
              </div>

              {/* Delivery Address Form */}
              {deliveryMethod === 'physical' && (
                <div className="bg-surface-container border border-surface-variant rounded-lg p-4 space-y-4">
                  <h3 className="text-[14px] font-semibold text-on-surface mb-2 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-outline" />
                    Địa chỉ giao hàng
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[12px] font-medium text-on-surface-variant mb-1">Tỉnh/Thành phố *</label>
                      <select className="w-full bg-surface-bright border border-outline-variant text-on-surface text-[16px] rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                        <option value="" disabled selected>Chọn Tỉnh/Thành phố</option>
                        <option value="sg">TP. Hồ Chí Minh</option>
                        <option value="hn">Hà Nội</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[12px] font-medium text-on-surface-variant mb-1">Quận/Huyện *</label>
                      <select className="w-full bg-surface-bright border border-outline-variant text-on-surface text-[16px] rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none">
                        <option value="" disabled selected>Chọn Quận/Huyện</option>
                        <option value="q1">Quận 1</option>
                        <option value="bt">Bình Thạnh</option>
                      </select>
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-[12px] font-medium text-on-surface-variant mb-1">Địa chỉ chi tiết *</label>
                      <input 
                        type="text" 
                        placeholder="Số nhà, Tên đường, Phường/Xã..."
                        className="w-full bg-surface-bright border border-outline-variant text-on-surface text-[16px] rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Summary Column */}
          <div className="md:col-span-4">
            <div className="sticky top-20 space-y-4">
              <div className="bg-surface-container-lowest border border-surface-variant rounded-xl shadow-sm overflow-hidden">
                <div className="w-full h-32 bg-surface-variant relative">
                  <img src="https://images.unsplash.com/photo-1540039155732-d68f1c4dd187?w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Event" />
                </div>
                <div className="p-4 border-b border-surface-variant">
                  <h3 className="text-[24px] font-semibold text-on-surface line-clamp-2 mb-1">NEON NIGHTS TOUR 2024 - HO CHI MINH CITY</h3>
                  <p className="text-[16px] text-on-surface-variant flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> 24 Th10, 2024 • 19:00
                  </p>
                </div>
                <div className="p-4 border-b border-surface-variant space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[14px] font-semibold text-on-surface">VVIP - Zone A</p>
                      <p className="text-[16px] text-on-surface-variant">2 x 2,500,000 đ</p>
                    </div>
                    <p className="text-[14px] font-semibold text-on-surface">5,000,000 đ</p>
                  </div>
                </div>
                <div className="p-4 space-y-2 bg-surface-bright">
                  <div className="flex justify-between items-center text-on-surface-variant">
                    <span className="text-[16px]">Tạm tính</span>
                    <span className="text-[16px]">5,000,000 đ</span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface-variant">
                    <span className="text-[16px]">Phí xử lý</span>
                    <span className="text-[16px]">50,000 đ</span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface-variant">
                    <span className="text-[16px]">Phí giao hàng</span>
                    <span className="text-[16px]">30,000 đ</span>
                  </div>
                  <div className="pt-2 mt-2 border-t border-outline-variant border-dashed flex justify-between items-end">
                    <span className="text-[14px] font-semibold text-on-surface">Tổng cộng</span>
                    <span className="text-[32px] font-bold text-primary">5,080,000 đ</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => navigate('/success')}
                className="w-full bg-secondary-container hover:bg-secondary text-on-secondary-container hover:text-on-secondary text-[14px] font-semibold py-4 px-6 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Xác nhận & Thanh toán
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
              <p className="text-center text-[12px] font-medium text-outline mt-2">Bằng việc thanh toán, bạn đồng ý với Điều khoản dịch vụ.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
