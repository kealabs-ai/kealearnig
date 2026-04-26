import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, Clock, Award,
  LogOut, GraduationCap, Sparkles, ChevronRight, Settings,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const navItems = [
  {
    to: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    short: 'Início',
    emoji: '🏠',
    color: 'from-violet-500 to-indigo-500',
    glow: 'shadow-indigo-500/40',
    iconBg: 'linear-gradient(135deg, #7c3aed, #6366f1)',
    iconShadow: 'rgba(99,102,241,0.5)',
  },
  {
    to: '/courses',
    icon: BookOpen,
    label: 'Meus Cursos',
    short: 'Cursos',
    emoji: '📚',
    color: 'from-cyan-500 to-blue-500',
    glow: 'shadow-blue-500/40',
    iconBg: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    iconShadow: 'rgba(59,130,246,0.5)',
  },
  {
    to: '/history',
    icon: Clock,
    label: 'Histórico',
    short: 'Histórico',
    emoji: '⏱️',
    color: 'from-amber-500 to-orange-500',
    glow: 'shadow-orange-500/40',
    iconBg: 'linear-gradient(135deg, #f59e0b, #f97316)',
    iconShadow: 'rgba(249,115,22,0.5)',
  },
  {
    to: '/certificates',
    icon: Award,
    label: 'Certificados',
    short: 'Certif.',
    emoji: '🏆',
    color: 'from-emerald-500 to-teal-500',
    glow: 'shadow-emerald-500/40',
    iconBg: 'linear-gradient(135deg, #10b981, #14b8a6)',
    iconShadow: 'rgba(16,185,129,0.5)',
  },
]

export function Sidebar() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside
        className="hidden md:flex w-72 flex-col h-screen sticky top-0 overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(160deg, #1e1b4b 0%, #312e81 40%, #1e1b4b 100%)' }}
      >
        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />
        <div className="absolute bottom-20 left-0 w-32 h-32 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #34d399, transparent)' }} />

        {/* Logo */}
        <div className="relative p-6 pb-5">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-2xl flex items-center justify-center animate-float"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <GraduationCap size={22} className="text-white" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                <Sparkles size={9} className="text-yellow-900" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-xl text-white tracking-tight">KeaLearning</span>
              <p className="text-indigo-300 text-xs">Plataforma de Ensino</p>
            </div>
          </div>
        </div>

        {/* User card */}
        <div className="mx-4 mb-5 rounded-2xl p-4 glass animate-fade-up">
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img src={user?.avatar} alt={user?.name}
                className="w-12 h-12 rounded-full border-2 border-violet-400/50" />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-indigo-900 rounded-full" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-white text-sm truncate">{user?.name}</p>
              <p className="text-indigo-300 text-xs truncate">{user?.email}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/5 rounded-full animate-progress"
                style={{ background: 'linear-gradient(90deg, #818cf8, #a78bfa)' }} />
            </div>
            <span className="text-indigo-300 text-xs font-medium">Nível 3</span>
          </div>
          <p className="text-indigo-400 text-xs mt-1">⚡ 1.240 XP acumulados</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
          <p className="text-indigo-400/60 text-xs font-semibold uppercase tracking-widest px-2 mb-3">Menu</p>
          {navItems.map(({ to, icon: Icon, label, emoji, color, glow, iconBg, iconShadow }, i) => (
            <NavLink
              key={to}
              to={to}
              style={{ animationDelay: `${i * 0.08}s` }}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-medium transition-all duration-300 animate-fade-left ${
                  isActive
                    ? `bg-gradient-to-r ${color} text-white shadow-lg ${glow} nav-active-glow`
                    : 'text-indigo-200 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.25)' : iconBg,
                      boxShadow: isActive ? 'none' : `0 4px 12px ${iconShadow}`,
                    }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                  <span className="flex-1">{label}</span>
                  <span className={`text-base transition-all duration-300 ${isActive ? 'opacity-100 scale-110' : 'opacity-0 scale-75 group-hover:opacity-60 group-hover:scale-100'}`}>
                    {emoji}
                  </span>
                  <ChevronRight size={14} className={`transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0'}`} />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 space-y-1">
          {isAdmin && (
            <button onClick={() => navigate('/admin')}
              className="group flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium text-indigo-300 hover:bg-violet-500/20 hover:text-violet-200 transition-all duration-300 w-full">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#6366f1)', boxShadow: '0 4px 12px rgba(99,102,241,0.4)' }}>
                <Settings size={16} className="text-white" />
              </div>
              Painel Admin
            </button>
          )}
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="group flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium text-indigo-300 hover:bg-red-500/20 hover:text-red-300 transition-all duration-300 w-full"
          >
            <div className="w-9 h-9 rounded-xl bg-white/5 group-hover:bg-red-500/20 flex items-center justify-center transition-all duration-300">
              <LogOut size={17} />
            </div>
            Sair da conta
          </button>
        </div>
      </aside>

      {/* ── Mobile top header ── */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3"
        style={{ background: 'linear-gradient(135deg, #1e1b4b, #312e81)' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <GraduationCap size={16} className="text-white" />
          </div>
          <span className="font-extrabold text-white text-base tracking-tight">KeaLearning</span>
        </div>
        <div className="flex items-center gap-2">
          <img src={user?.avatar} alt={user?.name}
            className="w-8 h-8 rounded-full border-2 border-violet-400/50" />
          <button
            onClick={() => { logout(); navigate('/login') }}
            className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-indigo-300"
          >
            <LogOut size={15} />
          </button>
        </div>
      </header>

      {/* ── Mobile bottom nav ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-2 py-2"
        style={{ background: 'linear-gradient(160deg, #1e1b4b, #312e81)', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      >
        {navItems.map(({ to, icon: Icon, short, color, iconBg, iconShadow }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition-all duration-300 ${
                isActive ? `bg-gradient-to-r ${color} shadow-lg` : ''
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: isActive ? 'rgba(255,255,255,0.25)' : iconBg,
                    boxShadow: isActive ? 'none' : `0 3px 8px ${iconShadow}`,
                  }}
                >
                  <Icon size={18} className="text-white" />
                </div>
                <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-indigo-300'}`}>
                  {short}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
