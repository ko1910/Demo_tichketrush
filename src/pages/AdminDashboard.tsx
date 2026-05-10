import { Menu, Settings, DollarSign, Ticket, Calendar as CalendarIcon, TrendingUp, User, Flame, LayoutDashboard, FileText, BarChart3 } from 'lucide-react';
import { TopNav } from '../components/TopNav';

export default function AdminDashboard() {
  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen pb-24 md:pb-0">
      <TopNav title="Admin Dashboard" showMenu={true} showSettings={true} />

      <main className="max-w-[1280px] mx-auto px-4 md:px-6 py-6 grid gap-6 grid-cols-1 md:grid-cols-12">
        {/* Virtual Queue Toggle (Quick Action) */}
        <section className="md:col-span-12">
          <div className="bg-surface-container-highest p-4 rounded-xl flex items-center justify-between border border-outline-variant/30 shadow-sm">
            <div>
              <h2 className="text-[24px] font-bold text-on-surface leading-tight">Virtual Queue System</h2>
              <p className="text-[16px] text-on-surface-variant">Enable to throttle incoming traffic during high-demand releases.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-14 h-7 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-secondary-container"></div>
              <span className="ml-3 text-[14px] font-semibold text-on-surface">Active</span>
            </label>
          </div>
        </section>

        {/* Stats Widgets */}
        <section className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/30 shadow-sm relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all"></div>
            <div className="flex items-center justify-between mb-2 relative z-10">
              <h3 className="text-[14px] font-semibold text-on-surface-variant">Total Revenue</h3>
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <p className="text-[48px] font-bold text-on-surface relative z-10 leading-none">$1.2M</p>
            <div className="mt-2 flex items-center gap-1 relative z-10 text-secondary-container">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[12px] font-medium">+12% vs last week</span>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/30 shadow-sm relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary-container/10 rounded-full blur-xl group-hover:bg-secondary-container/20 transition-all"></div>
            <div className="flex items-center justify-between mb-2 relative z-10">
              <h3 className="text-[14px] font-semibold text-on-surface-variant">Tickets Sold</h3>
              <Ticket className="w-6 h-6 text-secondary-container" />
            </div>
            <p className="text-[48px] font-bold text-on-surface relative z-10 leading-none">45,892</p>
            <div className="mt-2 flex items-center gap-1 relative z-10 text-secondary-container">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[12px] font-medium">+5% vs last week</span>
            </div>
          </div>

          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/30 shadow-sm relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-tertiary-container/10 rounded-full blur-xl group-hover:bg-tertiary-container/20 transition-all"></div>
            <div className="flex items-center justify-between mb-2 relative z-10">
              <h3 className="text-[14px] font-semibold text-on-surface-variant">Active Events</h3>
              <CalendarIcon className="w-6 h-6 text-tertiary-container" />
            </div>
            <p className="text-[48px] font-bold text-on-surface relative z-10 leading-none">24</p>
            <div className="mt-2 flex items-center gap-1 relative z-10 text-on-surface-variant">
              <span className="text-[12px] font-medium">3 closing soon</span>
            </div>
          </div>
        </section>

        {/* Main Content Split */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Pending Orders */}
          <section className="md:col-span-8 bg-surface-container-low rounded-xl border border-outline-variant/30 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[24px] font-bold text-on-surface">Pending Orders</h2>
              <button className="text-[14px] font-semibold text-primary hover:text-primary-container transition-colors">View All</button>
            </div>
            
            <div className="flex flex-col gap-2">
              {[
                { id: 'TXN-8923', type: '2x VIP Tickets • Neon Dreams Festival', price: '$450.00' },
                { id: 'TXN-8924', type: '1x Gen Admission • Tech Summit 24', price: '$120.00' },
                { id: 'TXN-8925', type: '4x Standard • Comedy Night', price: '$200.00' }
              ].map(txn => (
                <div key={txn.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-2 bg-surface rounded-lg border border-outline-variant/20 hover:bg-surface-container-lowest transition-colors">
                  <div className="flex items-start gap-2 mb-2 sm:mb-0">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-on-surface leading-tight">{txn.id}</p>
                      <p className="text-[12px] font-medium text-on-surface-variant">{txn.type}</p>
                      <p className="text-[12px] font-medium text-on-surface-variant mt-1">{txn.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:ml-auto">
                    <button className="flex-1 sm:flex-none px-4 py-2 bg-surface border border-outline text-on-surface text-[14px] font-semibold rounded-lg hover:bg-error-container hover:text-on-error-container hover:border-error-container transition-colors active:scale-95">Reject</button>
                    <button className="flex-1 sm:flex-none px-4 py-2 bg-primary text-on-primary text-[14px] font-semibold rounded-lg hover:bg-primary-container transition-colors active:scale-95">Approve</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Hottest Events */}
          <section className="md:col-span-4 bg-surface-container-low rounded-xl border border-outline-variant/30 shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[24px] font-bold text-on-surface">Hottest Events</h2>
              <Flame className="w-6 h-6 text-secondary-container" />
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary-container shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold text-on-surface truncate">Neon Dreams Festival</p>
                  <div className="w-full bg-surface-variant rounded-full h-1.5 mt-1">
                    <div className="bg-secondary-container h-1.5 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                <span className="text-[14px] font-semibold text-on-surface">95%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-tertiary-container to-primary-container shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold text-on-surface truncate">Tech Summit 24</p>
                  <div className="w-full bg-surface-variant rounded-full h-1.5 mt-1">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
                <span className="text-[14px] font-semibold text-on-surface">82%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-tertiary shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold text-on-surface truncate">Comedy Night Special</p>
                  <div className="w-full bg-surface-variant rounded-full h-1.5 mt-1">
                    <div className="bg-tertiary-container h-1.5 rounded-full" style={{ width: '68%' }}></div>
                  </div>
                </div>
                <span className="text-[14px] font-semibold text-on-surface">68%</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Admin Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-4 pt-2 bg-surface shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.02)] z-50 rounded-t-xl">
        <a href="#" className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 active:scale-90 transition-transform">
          <LayoutDashboard className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">Dashboard</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-low transition-colors active:scale-90 transition-transform">
          <CalendarIcon className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">Events</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-low transition-colors active:scale-90 transition-transform">
          <FileText className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">Approvals</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant p-2 hover:bg-surface-container-low transition-colors active:scale-90 transition-transform">
          <BarChart3 className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-semibold">Reports</span>
        </a>
      </nav>
    </div>
  );
}
