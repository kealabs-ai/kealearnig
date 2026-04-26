import { Link } from 'react-router-dom'
import { BookOpen, CheckCircle, Award, TrendingUp, ArrowRight, Flame, Target } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../contexts/ProgressContext'
import { mockHistory } from '../data/mock'

const greetings = ['Olá', 'Oi', 'E aí']
const greeting = greetings[new Date().getHours() < 12 ? 0 : new Date().getHours() < 18 ? 1 : 2]

export function DashboardPage() {
  const { user } = useAuth()
  const { courses: mockCourses, history: liveHistory } = useProgress()

  const stats = {
    total:        mockCourses.length,
    completed:    mockCourses.filter(c => c.status === 'completed').length,
    inProgress:   mockCourses.filter(c => c.status === 'in_progress').length,
    certificates: mockCourses.filter(c => c.status === 'completed').length,
  }

  const inProgressCourses = mockCourses.filter(c => c.status === 'in_progress')
  const recentHistory = [...liveHistory, ...mockHistory].slice(0, 4)

  const statCards = [
    { label: 'Matriculados',  value: stats.total,        icon: BookOpen,     gradient: 'from-violet-500 to-indigo-600', shadow: 'shadow-indigo-200', bg: 'from-violet-50 to-indigo-50',  text: 'text-indigo-600' },
    { label: 'Em Andamento',  value: stats.inProgress,   icon: Flame,        gradient: 'from-amber-400 to-orange-500',  shadow: 'shadow-orange-200', bg: 'from-amber-50 to-orange-50',   text: 'text-orange-600' },
    { label: 'Concluídos',    value: stats.completed,    icon: CheckCircle,  gradient: 'from-emerald-400 to-teal-500',  shadow: 'shadow-emerald-200',bg: 'from-emerald-50 to-teal-50',   text: 'text-emerald-600' },
    { label: 'Certificados',  value: stats.certificates, icon: Award,        gradient: 'from-pink-500 to-rose-500',     shadow: 'shadow-pink-200',   bg: 'from-pink-50 to-rose-50',      text: 'text-pink-600' },
  ]

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-6xl">

      {/* Hero banner */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden mb-5 sm:mb-8 animate-fade-up"
        style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #a21caf 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #fff, transparent)' }} />
          <div className="absolute bottom-0 left-1/3 w-32 h-32 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #fbbf24, transparent)' }} />
        </div>
        <div className="relative p-5 sm:p-7 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-indigo-200 text-xs sm:text-sm font-medium mb-1">
              {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white mb-1">
              {greeting}, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-indigo-200 text-xs sm:text-sm">Continue sua jornada de aprendizado hoje.</p>
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2.5 py-1.5 rounded-full text-white text-xs font-medium">
                <Flame size={12} className="text-amber-300" /> 7 dias 🔥
              </div>
              <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2.5 py-1.5 rounded-full text-white text-xs font-medium">
                <Target size={12} className="text-emerald-300" /> Meta: 65%
              </div>
            </div>
          </div>
          <div className="text-5xl sm:text-7xl animate-float select-none hidden sm:block ml-4">🎓</div>
        </div>
      </div>

      {/* Stat cards — 2 cols on mobile, 4 on lg */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-8">
        {statCards.map(({ label, value, icon: Icon, gradient, shadow, bg, text }, i) => (
          <div
            key={label}
            className={`bg-gradient-to-br ${bg} rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-white shadow-lg ${shadow} card-hover animate-fade-up`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className={`inline-flex p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-gradient-to-br ${gradient} shadow-md mb-2 sm:mb-3`}>
              <Icon size={18} className="text-white" />
            </div>
            <p className={`text-2xl sm:text-3xl font-extrabold ${text}`}>{value}</p>
            <p className="text-slate-500 text-xs font-medium mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Bottom panels — stacked on mobile, side-by-side on lg */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">

        {/* Continue learning */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-100 animate-fade-up delay-300">
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <div>
              <h2 className="font-bold text-slate-800 text-sm sm:text-base">Continuar Aprendendo</h2>
              <p className="text-slate-400 text-xs mt-0.5">Seus cursos em andamento</p>
            </div>
            <Link to="/courses"
              className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap">
              Ver todos <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {inProgressCourses.map((course, i) => (
              <div key={course.id} className="flex gap-3 group animate-fade-up" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                <img src={course.thumbnail} alt={course.title}
                  className="w-14 h-10 sm:w-16 sm:h-12 rounded-xl sm:rounded-2xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-300" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 truncate">{course.title}</p>
                  <p className="text-xs text-slate-400 mb-1.5">{course.instructor}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 sm:h-2 bg-slate-100 rounded-full overflow-hidden progress-bar">
                      <div className="h-full rounded-full animate-progress"
                        style={{ width: `${course.progress}%`, background: 'linear-gradient(90deg, #8b5cf6, #6366f1)' }} />
                    </div>
                    <span className="text-xs font-bold text-indigo-600">{course.progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-100 animate-fade-up delay-400">
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <div>
              <h2 className="font-bold text-slate-800 text-sm sm:text-base">Atividade Recente</h2>
              <p className="text-slate-400 text-xs mt-0.5">Suas últimas ações</p>
            </div>
            <Link to="/history"
              className="flex items-center gap-1 text-xs font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap">
              Ver tudo <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {recentHistory.map((entry, i) => (
              <div key={entry.id} className="flex items-start gap-3 animate-fade-up" style={{ animationDelay: `${0.5 + i * 0.08}s` }}>
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)' }}>
                  <TrendingUp size={13} className="text-violet-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">{entry.action}</p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{entry.courseTitle}</p>
                </div>
                <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-lg flex-shrink-0">
                  {new Date(entry.date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
