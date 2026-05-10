import { Search, Calendar } from 'lucide-react';
import { TopNav } from '../components/TopNav';
import { BottomNav } from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

export default function ResaleMarketplace() {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen pb-[100px]">
      <TopNav showBack={true} />

      <main className="max-w-[1280px] mx-auto px-4 md:px-6 mt-4">
        {/* Page Title & Mobile Search */}
        <div className="mb-6">
          <h2 className="text-[28px] md:text-[32px] font-bold text-on-background mb-4">Chợ Vé Resale</h2>
          <div className="md:hidden bg-surface-container-low border border-outline-variant rounded-full px-4 py-2 flex items-center w-full focus-within:border-primary transition-colors">
            <Search className="w-5 h-5 text-outline mr-2" />
            <input 
              type="text" 
              placeholder="Tìm kiếm sự kiện..." 
              className="bg-transparent border-none outline-none w-full text-[16px] text-on-surface placeholder:text-outline p-0 focus:ring-0"
            />
          </div>
        </div>

        {/* Filter Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide snap-x">
          <button className="snap-start shrink-0 bg-primary text-on-primary text-[14px] font-semibold px-4 py-2 rounded-full whitespace-nowrap shadow-sm">
            Sắp diễn ra
          </button>
          <button className="snap-start shrink-0 bg-surface-container-highest text-on-surface-variant text-[14px] font-semibold px-4 py-2 rounded-full whitespace-nowrap border border-outline-variant hover:bg-surface-variant transition-colors">
            Âm nhạc
          </button>
          <button className="snap-start shrink-0 bg-surface-container-highest text-on-surface-variant text-[14px] font-semibold px-4 py-2 rounded-full whitespace-nowrap border border-outline-variant hover:bg-surface-variant transition-colors">
            Thể thao
          </button>
        </div>

        {/* Resale Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 flex flex-col group">
            <div className="p-4 flex gap-4 border-b border-surface-variant items-start">
              <img 
                src="https://images.unsplash.com/photo-1540039155732-d68f1c4dd187?w=400&auto=format&fit=crop" 
                className="w-20 h-20 object-cover rounded-lg shrink-0" 
                alt="Event cover" 
              />
              <div>
                <h3 className="text-[14px] font-semibold text-on-background mb-1 line-clamp-2">The Eras Tour - Đêm 1</h3>
                <div className="flex items-center gap-1 text-[12px] text-outline mb-1">
                  <Calendar className="w-4 h-4" /> 15/10/2024
                </div>
                <span className="inline-block bg-surface-container-high text-on-surface text-[12px] font-medium px-2 py-1 rounded">Trạng thái: Đang mở</span>
              </div>
            </div>
            <div className="p-4 flex-grow bg-surface-bright">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-[12px] text-outline mb-1">Hạng vé</p>
                  <p className="text-[14px] font-semibold text-on-surface">VIP Zone A</p>
                </div>
                <div>
                  <p className="text-[12px] text-outline mb-1">Vị trí</p>
                  <p className="text-[14px] font-semibold text-on-surface">Khán đài A, Hàng 10, Ghế 25</p>
                </div>
              </div>
              <div className="flex items-end justify-between mt-auto">
                <div>
                  <p className="text-[12px] text-outline mb-1">Giá pass lại</p>
                  <p className="text-[24px] font-bold text-secondary-container">5.000.000 ₫</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-surface-container-lowest border-t border-surface-variant">
              <button 
                onClick={() => navigate('/resale-txn/1')}
                className="w-full bg-secondary-container text-on-secondary text-[14px] font-semibold py-3 rounded-lg hover:bg-secondary transition-colors shadow-sm active:scale-95"
              >
                Mua vé pass
              </button>
            </div>
          </div>

          {[
            {
              title: "Chung kết Cúp Quốc Gia 2024",
              date: "22/11/2024",
              tier: "Standard B",
              location: "Khu C, Hàng 5, Ghế 12",
              price: "1.200.000 ₫",
              img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&auto=format&fit=crop"
            },
            {
              title: "EDM Festival - Ravolution",
              date: "05/12/2024",
              tier: "GA (General Admission)",
              location: "Khu vực đứng",
              price: "850.000 ₫",
              img: "https://images.unsplash.com/photo-1470229722913-7c092bb45428?w=400&auto=format&fit=crop"
            }
          ].map((item, idx) => (
             <div key={idx} className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 flex flex-col group">
              <div className="p-4 flex gap-4 border-b border-surface-variant items-start">
                <img src={item.img} className="w-20 h-20 object-cover rounded-lg shrink-0" alt="Event cover" />
                <div>
                  <h3 className="text-[14px] font-semibold text-on-background mb-1 line-clamp-2">{item.title}</h3>
                  <div className="flex items-center gap-1 text-[12px] text-outline mb-1">
                    <Calendar className="w-4 h-4" /> {item.date}
                  </div>
                  <span className="inline-block bg-surface-container-high text-on-surface text-[12px] font-medium px-2 py-1 rounded">Trạng thái: Đang mở</span>
                </div>
              </div>
              <div className="p-4 flex-grow bg-surface-bright">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-[12px] text-outline mb-1">Hạng vé</p>
                    <p className="text-[14px] font-semibold text-on-surface">{item.tier}</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-outline mb-1">Vị trí</p>
                    <p className="text-[14px] font-semibold text-on-surface">{item.location}</p>
                  </div>
                </div>
                <div className="flex items-end justify-between mt-auto">
                  <div>
                    <p className="text-[12px] text-outline mb-1">Giá pass lại</p>
                    <p className="text-[24px] font-bold text-secondary-container">{item.price}</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-surface-container-lowest border-t border-surface-variant">
                <button 
                  onClick={() => navigate('/resale-txn/1')}
                  className="w-full bg-secondary-container text-on-secondary text-[14px] font-semibold py-3 rounded-lg hover:bg-secondary transition-colors shadow-sm active:scale-95"
                >
                  Mua vé pass
                </button>
              </div>
            </div>
          ))}
          
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
