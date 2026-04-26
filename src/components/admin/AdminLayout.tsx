import type React from 'react'
import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Palette, Cloud, Video, Mail, CreditCard,
  Shield, Users, BookOpen, Package, LogOut, GraduationCap,
  Sparkles, ChevronRight, Settings, ArrowLeft, Save,
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { usePlatform } from '../../contexts/admin/PlatformContext'

type NavItem = { to: string; icon: React.FC<{ size?: number; className?: string }>; label: string; iconBg: string; iconShadow: string; color: string; end?: boolean }
type NavGroup = { label: string; items: NavItem[] }

const navGroups: NavGroup[] = [
  {
    label: 'Visão Geral',
    items: [
      { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', iconBg: 'linear-gradient(135deg,#6366f1,#8b5cf6)', iconShadow: 'rgba(99,102,241,0.5)', color: 'from-violet-500 to-indigo-500', end: true },
    ],
  },
  {
    label: 'Plataforma',
    items: [
      { to: '/admin/whitelabel', icon: Palette,       label: 'White Label',   iconBg: 'linear-gradient(135deg,#ec4899,#f43f5e)', iconShadow: 'rgba(236,72,153,0.5)', color: 'from-pink-500 to-rose-500' },
      { to: '/admin/cdn',        icon: Cloud,          label: 'CDN & Arquivos', iconBg: 'linear-gradient(135deg,#06b6d4,#3b82f6)', iconShadow: 'rgba(59,130,246,0.5)', color: 'from-cyan-500 to-blue-500' },
      { to: '/admin/video',      icon: Video,          label: 'Vídeo',          iconBg: 'linear-gradient(135deg,#f59e0b,#ef4444)', iconShadow: 'rgba(239,68,68,0.5)',  color: 'from-amber-500 to-red-500' },
      { to: '/admin/email',      icon: Mail,           label: 'E-mail',         iconBg: 'linear-gradient(135deg,#10b981,#14b8a6)', iconShadow: 'rgba(16,185,129,0.5)', color: 'from-emerald-500 to-teal-500' },
      { to: '/admin/payment',    icon: CreditCard,     label: 'Pagamentos',     iconBg: 'linear-gradient(135deg,#8b5cf6,#6366f1)', iconShadow: 'rgba(139,92,246,0.5)', color: 'from-violet-500 to-indigo-500' },
      { to: '/admin/security',   icon: Shield,         label: 'Segurança',      iconBg: 'linear-gradient(135deg,#ef4444,#dc2626)', iconShadow: 'rgba(239,68,68,0.5)',  color: 'from-red-500 to-rose-600' },
    ],
  },
  {
    label: 'Conteúdo',
    items: [
      { to: '/admin/users',   icon: Users,    label: 'Usuários', iconBg: 'linear-gradient(135deg,#f59e0b,#f97316)', iconShadow: 'rgba(249,115,22,0.5)', color: 'from-amber-500 to-orange-500' },
      { to: '/admin/courses', icon: BookOpen, label: 'Cursos',   iconBg: 'linear-gradient(135deg,#06b6d4,#6366f1)', iconShadow: 'rgba(99,102,241,0.4)', color: 'from-cyan-500 to-indigo-500' },
      { to: '/admin/plans',   icon: Package,  label: 'Planos',   iconBg: 'linear-gradient(135deg,#10b981,#059669)', iconShadow: 'rgba(16,185,129,0.5)', color: 'from-emerald-500 to-green-600' },
    ],
  },
]

export function AdminLayout() {
  const { user, isAdmin, logout } = useAuth()
  const { isDirty, isSaving, saveConfig } = usePlatform()
  const navigate = useNavigate()

  if (!user) return <Navigate to="/login" replace />
  if (!isAdmin) return <Navigate to="/dashboard" replace />

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* ── Sidebar ── */}
      <aside className="hidden md:flex w-64 flex-col h-screen sticky top-0 overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(160deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%)' }}>

        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle,#a78bfa,transparent)' }} />

        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
              <GraduationCap size={20} className="text-white" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
                <Sparkles size={8} className="text-yellow-900" />
              </div>
            </div>
            <div>
              <p className="font-extrabold text-white text-sm">KeaLearning</p>
              <div className="flex items-center gap-1">
                <Settings size={10} className="text-indigo-400" />
                <span className="text-indigo-400 text-xs">Painel Admin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Admin user */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full border-2 border-violet-400/50" />
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{user.name}</p>
              <span className="text-xs bg-violet-500/30 text-violet-300 px-2 py-0.5 rounded-full">Administrador</span>
            </div>
          </div>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-4">
          {navGroups.map(group => (
            <div key={group.label}>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest px-2 mb-2">{group.label}</p>
              <div className="space-y-1">
                {group.items.map(({ to, icon: Icon, label, iconBg, iconShadow, color, end }) => (
                  <NavLink key={to} to={to} end={end ?? false}
                    className={({ isActive }) =>
                      `group flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                        isActive ? `bg-gradient-to-r ${color} text-white shadow-md` : 'text-slate-400 hover:bg-white/8 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                          style={{ background: isActive ? 'rgba(255,255,255,0.25)' : iconBg, boxShadow: isActive ? 'none' : `0 3px 8px ${iconShadow}` }}>
                          <Icon size={14} className="text-white" />
                        </div>
                        <span className="flex-1">{label}</span>
                        <ChevronRight size={12} className={`transition-all duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`} />
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <button onClick={() => navigate('/dashboard')}
            className="group flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:bg-white/8 hover:text-indigo-300 transition-all w-full">
            <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-indigo-500/20 flex items-center justify-center">
              <ArrowLeft size={13} />
            </div>
            Área do Aluno
          </button>
          <button onClick={() => { logout(); navigate('/login') }}
            className="group flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:bg-red-500/15 hover:text-red-400 transition-all w-full">
            <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-red-500/20 flex items-center justify-center">
              <LogOut size={13} />
            </div>
            Sair
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center md:hidden"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
              <Settings size={14} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-slate-800 text-sm truncate">Painel Administrativo</p>
              <p className="text-slate-400 text-xs hidden sm:block">Gerencie toda a plataforma</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {isDirty && (
              <span className="text-xs text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg hidden sm:block animate-slide-down">
                Alterações não salvas
              </span>
            )}
            <button
              onClick={saveConfig}
              disabled={!isDirty || isSaving}
              className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
            >
              <Save size={13} />
              {isSaving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 animate-fade-up">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
