import React, { useState, useEffect } from 'react';
import { 
  Home,
  LayoutDashboard, 
  Calculator, 
  Dumbbell, 
  BookOpen,
  Calendar,
  CalendarCheck2,
  History, 
  TrendingUp, 
  Trophy, 
  User, 
  Settings, 
  LogOut,
  LogIn,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Download,
  Lock,
  Scale,
  Shield,
  ArrowLeftRight,
  Info
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';
import { isDesignatedAdminEmail } from '../../utils/adminSecurity';

export const HOME_SUB_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'calculator', label: 'Weight Calculator', icon: Calculator, badge: 'Core' },
  { id: 'converter', label: 'Weight Conversion', icon: ArrowLeftRight, badge: 'KG⇄LB' },
  { id: 'attendance', label: 'Gym Attendance', icon: CalendarCheck2, badge: 'Streak' },
  { id: 'tracker', label: 'Workout Tracker', icon: Dumbbell },
  { id: 'planner', label: 'Weekly Planner', icon: Calendar, badge: '7-Day' },
  { id: 'library', label: 'Exercise Library', icon: BookOpen },
  { id: 'history', label: 'Workout History', icon: History },
  { id: 'analytics', label: 'Progress & Analytics', icon: TrendingUp },
  { id: 'records', label: 'Personal Records', icon: Trophy, badge: 'PRs' },
  { id: 'bodyweight', label: 'Body Weight', icon: Scale, badge: 'Track' },
];

export const Sidebar = ({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen, collapsed, setCollapsed, onOpenAuth, onOpenAdmin }) => {
  const { currentUser, userProfile, logout, isDemoMode, isFirebaseReady, demoAccessMode, toggleDemoAccessMode, isDevTester, toggleDevTester } = useAuth();
  const { isAdmin } = useAdmin();
  const [logoClicks, setLogoClicks] = useState(0);

  // Home features dropdown state
  const isCurrentTabInHome = activeTab === 'home' || HOME_SUB_ITEMS.some(item => item.id === activeTab);
  const [isHomeDropdownOpen, setIsHomeDropdownOpen] = useState(() => isCurrentTabInHome);

  // Automatically collapse upwards when navigating to About Us (or Profile / Settings),
  // and expand downwards when navigating to Home or any of its sub-items
  useEffect(() => {
    if (activeTab === 'about' || activeTab === 'profile' || activeTab === 'settings') {
      setIsHomeDropdownOpen(false);
    } else if (isCurrentTabInHome) {
      setIsHomeDropdownOpen(true);
    }
  }, [activeTab, isCurrentTabInHome]);

  // Switch to admin portal & admin features available strictly ONLY if logged-in user email is authorized administrator
  const isAdminUser = Boolean(
    currentUser &&
    !isDemoMode &&
    isDesignatedAdminEmail(currentUser.email)
  );

  const handleLogoAction = () => {
    if (collapsed) {
      setCollapsed(false);
      return;
    }
    // Secret 5-click toggle for developer/tester mode
    const count = logoClicks + 1;
    if (count >= 5) {
      toggleDevTester();
      setLogoClicks(0);
    } else {
      setLogoClicks(count);
      setTimeout(() => setLogoClicks(0), 3000);
    }
    handleSelectTab('home');
  };

  const handleSelectTab = (tabId) => {
    if (tabId === 'about' || tabId === 'profile' || tabId === 'settings') {
      setIsHomeDropdownOpen(false);
    }
    setActiveTab(tabId);
    if (setIsMobileOpen) setIsMobileOpen(false);
  };

  const handleHomeClick = () => {
    if (collapsed) {
      setCollapsed(false);
    }
    handleSelectTab('home');
    if (activeTab === 'home') {
      setIsHomeDropdownOpen(prev => !prev);
    } else {
      setIsHomeDropdownOpen(true);
    }
  };

  const handleToggleHomeDropdown = (e) => {
    e.stopPropagation();
    if (collapsed) {
      setCollapsed(false);
    }
    setIsHomeDropdownOpen(prev => !prev);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-midnight-bg/80 backdrop-blur-sm z-40 lg:hidden animate-in fade-in"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 bg-midnight-secondary border-r border-midnight-border flex flex-col justify-between transition-all duration-300 ease-in-out lg:translate-x-0 ${
          collapsed ? 'w-20' : 'w-64'
        } ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Top: Logo & Collapse Button */}
        <div className={`border-b border-midnight-border transition-all duration-200 shrink-0 ${
            collapsed ? 'p-3 flex flex-col items-center gap-2.5' : 'p-4 md:p-5 flex items-center justify-between'
          }`}>
            <button
              type="button"
              onClick={handleLogoAction}
              className={`flex items-center text-left group focus:outline-none rounded-xl transition ${
                collapsed 
                  ? 'justify-center cursor-pointer hover:scale-105 p-1' 
                  : 'gap-3 min-w-0 cursor-pointer'
              }`}
              title={collapsed ? 'Click logo to expand sidebar' : 'PlateSync - Home Hub'}
              aria-label={collapsed ? 'Expand sidebar' : 'PlateSync'}
            >
              <div className="relative p-0.5 rounded-xl bg-gradient-to-tr from-neon-cyan via-neon-violet to-neon-cyan shadow-glow-cyan shrink-0 group-hover:shadow-[0_0_15px_rgba(53,217,232,0.6)] transition-all">
                <div className="w-9 h-9 bg-midnight-card rounded-[10px] flex items-center justify-center p-1.5">
                  <img src="/logo.svg" alt="PlateSync" className="w-full h-full object-contain" />
                </div>
              </div>

              {!collapsed && (
                <div className="min-w-0 animate-in fade-in">
                  <h1 className="text-base font-black text-white tracking-tight leading-none">
                    Plate<span className="text-neon-cyan">Sync</span>
                  </h1>
                  <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">
                    Smart Workout Platform
                  </span>
                </div>
              )}
            </button>

            {/* Desktop Collapse / Expand Toggle */}
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className={`hidden lg:flex p-1.5 rounded-lg transition focus:outline-none ${
                collapsed 
                  ? 'text-neon-cyan hover:bg-midnight-elevated hover:text-white bg-midnight-card border border-midnight-border shadow-sm' 
                  : 'text-slate-400 hover:text-white hover:bg-midnight-elevated'
              }`}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
        </div>

        {/* Scrollable Center: Navigation Links */}
        <div className="flex-1 overflow-y-auto scrollbar-none p-3 space-y-3">
          <nav className="space-y-1">
            
            {/* 1. HOME with Dropdown Toggle */}
            <div>
              <div
                onClick={handleHomeClick}
                title={collapsed ? 'Home Hub' : undefined}
                className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3.5'} py-2.5 rounded-xl font-medium text-xs transition-all duration-150 group cursor-pointer ${
                  activeTab === 'home'
                    ? 'bg-neon-cyan text-slate-950 font-bold shadow-lg shadow-neon-cyan/20'
                    : isCurrentTabInHome
                      ? 'bg-midnight-card text-neon-cyan font-bold border border-neon-cyan/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-midnight-card'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Home className={`w-4 h-4 shrink-0 transition-transform ${activeTab === 'home' ? 'text-slate-950' : 'text-slate-400 group-hover:text-neon-cyan group-hover:scale-110'}`} />
                  {!collapsed && <span className="truncate">Home</span>}
                </div>

                {!collapsed && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handleToggleHomeDropdown}
                      className={`p-1 rounded-md transition hover:bg-black/20 ${activeTab === 'home' ? 'text-slate-950' : 'text-slate-400 hover:text-white'}`}
                      title={isHomeDropdownOpen ? "Collapse features dropdown" : "Expand features dropdown"}
                    >
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isHomeDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                )}
              </div>

              {/* Sub-Items Dropdown: Dashboard to Body Weight (Smooth Upward Collapse / Downward Expand) */}
              {!collapsed && (
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isHomeDropdownOpen
                      ? 'max-h-[600px] opacity-100 mt-1 ml-3 pl-2 border-l border-midnight-border/70 space-y-1'
                      : 'max-h-0 opacity-0 pointer-events-none mt-0 ml-3 pl-2 border-l border-transparent'
                  }`}
                >
                  {HOME_SUB_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const isLocked = (!currentUser || (isDemoMode && demoAccessMode === 'calculator-only')) && item.id !== 'calculator' && item.id !== 'converter';

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectTab(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg font-medium text-xs transition-all group ${
                          isActive
                            ? 'bg-neon-cyan text-slate-950 font-bold shadow-md shadow-neon-cyan/20'
                            : isLocked
                              ? 'text-slate-500 hover:text-slate-300 hover:bg-midnight-card/50'
                              : 'text-slate-400 hover:text-slate-100 hover:bg-midnight-card'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className={`w-3.5 h-3.5 shrink-0 transition-transform ${isActive ? 'text-slate-950' : isLocked ? 'text-slate-500' : 'text-slate-400 group-hover:text-neon-cyan group-hover:scale-110'}`} />
                          <span className={`truncate text-[11px] ${isLocked ? 'text-slate-500 font-normal' : ''}`}>{item.label}</span>
                        </div>

                        {isLocked ? (
                          <span className="text-[8px] font-bold px-1 py-0.2 rounded bg-midnight-bg text-slate-500 border border-midnight-border flex items-center gap-0.5" title="Sign in to unlock">
                            <Lock className="w-2.5 h-2.5" />
                          </span>
                        ) : item.badge ? (
                          <span
                            className={`text-[8px] font-black px-1.5 py-0.2 rounded ${
                              isActive
                                ? 'bg-slate-950/20 text-slate-950'
                                : 'bg-midnight-elevated text-neon-cyan border border-neon-cyan/30'
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. ABOUT US (Below Home & Dropdown, Above Profile) */}
            <button
              type="button"
              onClick={() => handleSelectTab('about')}
              title={collapsed ? 'About Us & Guide' : undefined}
              className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3.5'} py-2.5 rounded-xl font-medium text-xs transition-all duration-150 group ${
                activeTab === 'about'
                  ? 'bg-neon-cyan text-slate-950 font-bold shadow-lg shadow-neon-cyan/20'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-midnight-card'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Info className={`w-4 h-4 shrink-0 transition-transform ${activeTab === 'about' ? 'text-slate-950' : 'text-slate-400 group-hover:text-neon-cyan group-hover:scale-110'}`} />
                {!collapsed && <span className="truncate">About Us</span>}
              </div>

              {!collapsed && (
                <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                  activeTab === 'about'
                    ? 'bg-slate-950/20 text-slate-950'
                    : 'bg-amber-400/10 text-amber-300 border border-amber-400/30'
                }`}>
                  Guide
                </span>
              )}
            </button>

            {/* 3. PROFILE */}
            <button
              type="button"
              onClick={() => handleSelectTab('profile')}
              title={collapsed ? 'Athlete Profile' : undefined}
              className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3.5'} py-2.5 rounded-xl font-medium text-xs transition-all duration-150 group ${
                activeTab === 'profile'
                  ? 'bg-neon-cyan text-slate-950 font-bold shadow-lg shadow-neon-cyan/20'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-midnight-card'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <User className={`w-4 h-4 shrink-0 transition-transform ${activeTab === 'profile' ? 'text-slate-950' : 'text-slate-400 group-hover:text-neon-cyan group-hover:scale-110'}`} />
                {!collapsed && <span className="truncate">Profile</span>}
              </div>
            </button>

            {/* 4. SETTINGS */}
            <button
              type="button"
              onClick={() => handleSelectTab('settings')}
              title={collapsed ? 'Platform Settings' : undefined}
              className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3.5'} py-2.5 rounded-xl font-medium text-xs transition-all duration-150 group ${
                activeTab === 'settings'
                  ? 'bg-neon-cyan text-slate-950 font-bold shadow-lg shadow-neon-cyan/20'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-midnight-card'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Settings className={`w-4 h-4 shrink-0 transition-transform ${activeTab === 'settings' ? 'text-slate-950' : 'text-slate-400 group-hover:text-neon-cyan group-hover:scale-110'}`} />
                {!collapsed && <span className="truncate">Settings</span>}
              </div>
            </button>

            {/* Switch to Admin Portal (Available ONLY if logged in using admin email) */}
            {isAdminUser && (
              <button
                type="button"
                onClick={onOpenAdmin || (() => window.dispatchEvent(new CustomEvent('platesync_open_admin')))}
                className={`w-full mt-2.5 flex items-center ${collapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 rounded-xl text-xs font-bold transition bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border border-amber-400/30 shadow-sm`}
                title="Switch to Admin Portal"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  {!collapsed && <span>Switch to Admin Portal</span>}
                </div>
              </button>
            )}
          </nav>
        </div>

        {/* Bottom: User Profile & Session Controls */}
        <div className="p-3 border-t border-midnight-border space-y-3">
          {/* Status Chip */}
          {!collapsed && (
            <div className="p-2.5 rounded-xl bg-midnight-card border border-midnight-border text-[11px] space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${isDemoMode ? 'bg-neon-cyan shadow-glow-cyan' : isFirebaseReady ? 'bg-neon-success' : 'bg-neon-warning'}`} />
                  <span className="text-slate-300 font-bold">
                    {isDemoMode ? (demoAccessMode === 'calculator-only' ? 'Demo (Calculator)' : 'Demo (Full Access)') : isFirebaseReady ? 'Firebase Cloud' : 'Local Sandbox'}
                  </span>
                </div>
                {isDemoMode && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 font-bold">
                    DEMO
                  </span>
                )}
              </div>

              {/* Developer Toggle: Only rendered when dev mode is active */}
              {isDemoMode && isDevTester && (
                <button
                  type="button"
                  onClick={toggleDemoAccessMode}
                  className="w-full py-1 px-2 rounded-lg bg-midnight-bg hover:bg-midnight-elevated border border-midnight-border text-[10px] text-slate-300 hover:text-white transition font-mono"
                  title="Toggle full access for testing updates"
                >
                  {demoAccessMode === 'calculator-only' ? 'Testing? Unlock All Tabs' : 'Lock to Calculator Only'}
                </button>
              )}
            </div>
          )}

          {/* User Row or Guest Sign In */}
          {!currentUser ? (
            <button
              type="button"
              onClick={onOpenAuth}
              className={`w-full py-2.5 px-3 rounded-xl bg-neon-cyan hover:bg-[#29bfcd] text-slate-950 font-black text-xs flex items-center ${collapsed ? 'justify-center' : 'justify-center gap-2'} transition shadow-lg shadow-neon-cyan/25 active:scale-95`}
              title="Sign In or Register"
            >
              <LogIn className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Sign In / Register</span>}
            </button>
          ) : (
            <div className={`flex ${collapsed ? 'flex-col items-center gap-2' : 'items-center justify-between'} pt-1`}>
              <div
                onClick={() => handleSelectTab('profile')}
                title={collapsed ? (userProfile?.name || 'Athlete Profile') : undefined}
                className={`flex items-center gap-2.5 cursor-pointer group ${collapsed ? '' : 'flex-1 min-w-0 mr-1'}`}
              >
                <img
                  src={
                    userProfile?.profileImage ||
                    currentUser?.photoURL ||
                    `https://api.dicebear.com/7.x/bottts/svg?seed=${userProfile?.name || 'athlete'}`
                  }
                  alt="Avatar"
                  className="w-8 h-8 rounded-full border border-midnight-border bg-midnight-card object-cover shrink-0 group-hover:border-neon-cyan transition"
                />
                {!collapsed && (
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white truncate group-hover:text-neon-cyan transition">
                      {userProfile?.name || currentUser?.displayName || 'Athlete'}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate font-mono">
                      {currentUser?.email || 'Logged In'}
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={logout}
                title="Log Out"
                className="p-2 text-slate-400 hover:text-neon-error hover:bg-neon-error/10 rounded-xl transition shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
