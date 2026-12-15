import React from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  Calendar,
  BarChart3,
  Settings,
  X,
  Zap,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tasks', label: 'My Tasks', icon: CheckSquare },
  { id: 'planner', label: 'AI Planner', icon: Sparkles },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activePage,
  onNavigate,
  profile,
  pendingCount,
  mobileOpen,
  onCloseMobile,
}) {
  const handleNav = (id) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#21152E]/50 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#21152E] text-white flex flex-col justify-between transition-transform duration-300 ease-out lg:static lg:translate-x-0 shrink-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top brand + nav */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-3 pb-6 border-b border-white/10">
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#C5F36B] text-[#21152E] flex items-center justify-center shadow-[0_6px_20px_rgba(197,243,107,0.28)] group-hover:scale-105 transition-transform">
                <Zap className="w-6 h-6 fill-[#21152E]" />
              </div>
              <div>
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  SmartTask AI
                </span>
                <span className="block text-[11px] font-medium text-[#E9E2F0]/75">
                  Plan Smarter. Achieve More.
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-xl text-[#E9E2F0]/70 hover:text-white hover:bg-white/10"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#C5F36B] text-[#21152E] shadow-[0_8px_20px_rgba(197,243,107,0.22)]'
                      : 'text-[#E9E2F0]/80 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`w-5 h-5 ${
                        isActive ? 'text-[#21152E]' : 'text-[#E9E2F0]/70'
                      }`}
                    />
                    {item.label}
                  </span>

                  {item.id === 'tasks' && pendingCount > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        isActive
                          ? 'bg-[#21152E] text-[#C5F36B]'
                          : 'bg-white/12 text-[#FFBFA3]'
                      }`}
                    >
                      {pendingCount}
                    </span>
                  )}

                  {item.id === 'planner' && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isActive
                          ? 'bg-[#21152E] text-[#C5F36B]'
                          : 'bg-[#66D9C1]/20 text-[#66D9C1]'
                      }`}
                    >
                      AI
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom promo + user profile */}
        <div className="p-5 space-y-4">
          <div className="rounded-2xl bg-[#332245] border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#C5F36B]">
              <Sparkles className="w-4 h-4" />
              Midnight Bloom Mode
            </div>
            <p className="text-[11px] text-[#E9E2F0]/80 mt-1.5 leading-relaxed">
              Demo workspace saved locally in your browser. Zero setup required.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleNav('settings')}
            className="w-full flex items-center gap-3 p-3 rounded-2xl bg-white/6 hover:bg-white/12 border border-white/10 transition-colors text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFBFA3] to-[#F4C95D] text-[#21152E] font-extrabold text-sm flex items-center justify-center shrink-0">
              {profile.avatarInitials || 'SB'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white truncate">
                {profile.fullName || profile.name}
              </p>
              <p className="text-xs text-[#E9E2F0]/70 truncate">
                {profile.role}
              </p>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
