import { Users, BookOpen, DollarSign, TrendingUp, Award, Eye, Star, ArrowUpRight } from 'lucide-react'
import { mockAdminStudents, mockAdminCourses } from '../../data/mock'

const metrics = [
  { label: 'Total de Alunos',   value: '4.820',   change: +12.5, icon: Users,       gradient: 'from-violet-500 to-indigo-600', bg: 'from-violet-50 to-indigo-50',  text: 'text-indigo-600' },
  { label: 'Cursos Publicados', value: '24',       change: +3,    icon: BookOpen,    gradient: 'from-cyan-500 to-blue-500',    bg: 'from-cyan-50 to-blue-50',      text: 'text-blue-600' },
  { label: 'Receita Mensal',    value: 'R$48.2k',  change: +18.3, icon: DollarSign,  gradient: 'from-emerald-400 to-teal-500', bg: 'from-emerald-50 to-teal-50',   text: 'text-emerald-600' },
  { label: 'Taxa de Conclusão', value: '67%',      change: +4.1,  icon: TrendingUp,  gradient: 'from-amber-400 to-orange-500', bg: 'from-amber-50 to-orange-50',   text: 'text-orange-600' },
  { label: 'Certificados',      value: '1.240',    change: +22,   icon: Award,       gradient: 'from-pink-500 to-rose-500',    bg: 'from-pink-50 to-rose-50',      text: 'text-pink-600' },
  { label: 'Acessos Hoje',      value: '892',      change: +7.8,  icon: Eye,         gradient: 'from-purple-500 to-violet-500',bg: 'from-purple-50 to-violet-50',  text: 'text-purple-600' },
]

const barData = [
  { month: 'Nov', value: 32 }, { month: 'Dez', value: 45 }, { month: 'Jan', value: 38 },
  { month: 'Fev', value: 52 }, { month: 'Mar', value: 61 }, { month: 'Abr', value: 48 },
]
const maxBar = Math.max(...barData.map(d => d.value))

const planColors: Record<string, string> = {
  free: 'bg-slate-100 text-slate-600',
  basic: 'bg-blue-100 text-blue-700',
  pro: 'bg-violet-100 text-violet-700',
  enterprise: 'bg-amber-100 text-amber-700',
}
const statusColors: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-700',
  inactive: 'bg-slate-100 text-slate-500',
  suspended: 'bg-red-100 text-red-600',
}
const courseStatusColors: Record<string, string> = {
  published: 'bg-emerald-100 text-emerald-700',
  draft: 'bg-amber-100 text-amber-700',
  archived: 'bg-slate-100 text-slate-500',
}

export function AdminDashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl">

      {/* Header */}
      <div className="animate-fade-up">
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800">Visão Geral da Plataforma</h1>
        <p className="text-slate-400 text-sm mt-1">Dados atualizados em tempo real · {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 animate-fade-up delay-100">
        {metrics.map(({ label, value, change, icon: Icon, gradient, bg, text }, i) => (
          <div key={label} className={`bg-gradient-to-br ${bg} rounded-2xl p-4 border border-white shadow-sm card-hover animate-fade-up`}
            style={{ animationDelay: `${i * 0.07}s` }}>
            <div className={`inline-flex p-2 rounded-xl bg-gradient-to-br ${gradient} shadow-sm mb-2`}>
              <Icon size={16} className="text-white" />
            </div>
            <p className={`text-xl font-extrabold ${text}`}>{value}</p>
            <p className="text-slate-500 text-xs mt-0.5 leading-tight">{label}</p>
            <div className="flex items-center gap-1 mt-1.5">
              <ArrowUpRight size={11} className="text-emerald-500" />
              <span className="text-xs font-semibold text-emerald-600">+{change}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">

        {/* Bar chart */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm animate-fade-up delay-200">
          <h3 className="font-bold text-slate-800 text-sm mb-1">Novos Alunos</h3>
          <p className="text-slate-400 text-xs mb-4">Últimos 6 meses</p>
          <div className="flex items-end gap-2 h-28">
            {barData.map(({ month, value }) => (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-bold text-slate-600">{value}</span>
                <div className="w-full rounded-t-lg animate-progress"
                  style={{
                    height: `${(value / maxBar) * 80}px`,
                    background: 'linear-gradient(180deg,#8b5cf6,#6366f1)',
                    minHeight: '8px',
                  }} />
                <span className="text-xs text-slate-400">{month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top courses */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm animate-fade-up delay-300">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Top Cursos</h3>
          <div className="space-y-3">
            {mockAdminCourses.filter(c => c.status === 'published').slice(0, 4).map(course => (
              <div key={course.id} className="flex items-center gap-3">
                <img src={course.thumbnail} alt={course.title} className="w-10 h-8 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-700 truncate">{course.title}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <span className="text-xs text-slate-400">{course.rating} · {course.students.toLocaleString()} alunos</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-600 flex-shrink-0">
                  R${(course.revenue / 1000).toFixed(0)}k
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">

        {/* Recent students */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-300">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">Alunos Recentes</h3>
            <span className="text-xs text-indigo-600 font-semibold">{mockAdminStudents.length} total</span>
          </div>
          <div className="divide-y divide-slate-50">
            {mockAdminStudents.slice(0, 5).map(s => (
              <div key={s.id} className="flex items-center gap-3 px-5 py-3">
                <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-full flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-700 truncate">{s.name}</p>
                  <p className="text-xs text-slate-400 truncate">{s.email}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${planColors[s.plan]}`}>{s.plan}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[s.status]}`}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Course status */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-400">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">Status dos Cursos</h3>
            <span className="text-xs text-indigo-600 font-semibold">{mockAdminCourses.length} total</span>
          </div>
          <div className="divide-y divide-slate-50">
            {mockAdminCourses.map(c => (
              <div key={c.id} className="flex items-center gap-3 px-5 py-3">
                <img src={c.thumbnail} alt={c.title} className="w-10 h-7 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-700 truncate">{c.title}</p>
                  <p className="text-xs text-slate-400">{c.students} alunos · {c.duration}</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${courseStatusColors[c.status]}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
