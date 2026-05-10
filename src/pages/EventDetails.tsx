import { Calendar, MapPin, Hourglass, Star, ShoppingCart } from 'lucide-react';
import { TopNav } from '../components/TopNav';
import { useNavigate, useParams } from 'react-router-dom';

export default function EventDetails() {
  const navigate = useNavigate();
  // const { id } = useParams(); // Using dummy ID for now

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <TopNav showBack={true} />
      
      <main className="max-w-[1280px] mx-auto md:px-6 md:py-8 md:grid md:grid-cols-12 gap-5 lg:gap-8">
        
        {/* Left Column: Event Details */}
        <div className="md:col-span-12 lg:col-span-8">
          {/* Hero Banner */}
          <div className="w-full h-64 md:h-[400px] relative md:rounded-xl overflow-hidden shadow-lg bg-surface-variant">
            <img 
              src="https://images.unsplash.com/photo-1501281668745-f7f5792203bba?w=1600&auto=format&fit=crop" 
              alt="Concert stage lighting" 
              className="w-full h-full object-cover object-center" 
            />
            {/* Virtual Queue Badge */}
            <div className="absolute top-4 left-4 bg-secondary-container text-on-secondary-container text-[14px] font-semibold px-2 py-1 rounded-full flex items-center gap-2 shadow-md">
              <Hourglass className="w-4 h-4" />
              Virtual Queue Supported
            </div>
          </div>
          
          {/* Event Header Info */}
          <div className="px-4 py-6 md:px-0">
            <div className="flex flex-col gap-4">
              <h1 className="text-[28px] md:text-[32px] font-bold text-on-background leading-tight">
                Neon Nights Live: World Tour 2024
              </h1>
              
              <div className="flex flex-col gap-3 text-on-surface-variant bg-surface-container-low p-4 rounded-xl border border-surface-variant">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-primary" />
                  <span className="text-[16px]">Saturday, October 28, 2024 • 8:00 PM</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  <div className="text-[16px]">
                    <p className="font-semibold text-on-background">Grand Arena Stadium</p>
                    <p className="text-outline">123 Entertainment Blvd, Metropolis, NY</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Event Description */}
            <div className="mt-6">
              <h2 className="text-[24px] font-bold mb-2 text-on-background">About the Event</h2>
              <p className="text-[16px] text-on-surface-variant leading-relaxed">
                Experience the ultimate fusion of electronic beats and stunning visual arts at the Neon Nights Live Tour. Join thousands of fans for an unforgettable night featuring top-tier sound engineering and a groundbreaking light show. Secure your spot now for the most anticipated event of the year.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Tickets & Map */}
        <div className="lg:col-span-4 px-4 md:px-0 flex flex-col gap-6">
          {/* Mini Map */}
          <div className="w-full h-48 bg-surface-variant rounded-xl overflow-hidden shadow-sm border border-surface-variant relative hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop" 
              alt="Map location" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute bottom-2 right-2 bg-surface text-on-surface text-[12px] font-medium px-2 py-1 rounded shadow-sm">
              View full map
            </div>
          </div>
          
          {/* Ticket Categories */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-surface-variant p-4 md:p-6 mb-8 md:mb-0">
            <h2 className="text-[24px] font-bold mb-4 text-on-background">Select Tickets</h2>
            <div className="flex flex-col gap-2">
              {/* Ticket Card: VIP */}
              <div 
                className="flex items-center justify-between p-4 rounded-lg border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer group"
                onClick={() => navigate('/seat-selection/1')}
              >
                <div>
                  <h3 className="text-[14px] font-semibold text-primary flex items-center gap-2">
                    <Star className="w-[18px] h-[18px]" /> VIP Package
                  </h3>
                  <p className="text-[12px] text-on-surface-variant mt-1">Front row, meet & greet, exclusive merch.</p>
                </div>
                <div className="text-right">
                  <span className="text-[24px] font-bold text-on-background">$299</span>
                </div>
              </div>
              
              {/* Ticket Card: GA */}
              <div 
                className="flex items-center justify-between p-4 rounded-lg border-2 border-primary bg-surface-container-low transition-colors cursor-pointer relative overflow-hidden"
                onClick={() => navigate('/seat-selection/1')}
              >
                {/* Active indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
                <div>
                  <h3 className="text-[14px] font-semibold text-on-background">General Admission</h3>
                  <p className="text-[12px] text-outline mt-1">Floor access, standing room.</p>
                </div>
                <div className="text-right">
                  <span className="text-[24px] font-bold text-on-background">$149</span>
                </div>
              </div>
              
              {/* Ticket Card: Standard */}
              <div 
                className="flex items-center justify-between p-4 rounded-lg border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer"
                onClick={() => navigate('/seat-selection/1')}
              >
                <div>
                  <h3 className="text-[14px] font-semibold text-on-background">Standard Seating</h3>
                  <p className="text-[12px] text-outline mt-1">Reserved seats in tier 1 & 2.</p>
                </div>
                <div className="text-right">
                  <span className="text-[24px] font-bold text-on-background">$89</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Desktop Checkout Button */}
          <div className="hidden lg:block">
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-secondary-container text-on-secondary-container text-[14px] font-semibold py-4 rounded-lg hover:bg-secondary transition-colors hover:text-on-secondary active:scale-95 shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Mua vé ngay
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Fixed Bottom Action Area */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest p-4 border-t border-surface-variant shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 flex items-center justify-between">
        <div>
          <p className="text-[12px] text-on-surface-variant">Selected: General Admission</p>
          <p className="text-[24px] font-bold text-on-background">$149.00</p>
        </div>
        <button 
          onClick={() => navigate('/checkout')}
          className="bg-secondary-container text-on-secondary-container text-[14px] font-semibold py-3 px-8 rounded-lg hover:bg-secondary hover:text-on-secondary transition-colors active:scale-95 shadow-md"
        >
          Mua vé ngay
        </button>
      </div>
    </div>
  );
}
