import { useNavigate } from 'react-router-dom'
import { Clock, BookOpen, CheckCircle, PlayCircle, Circle, Zap } from 'lucide-react'
import type { Course } from '../types'

const statusConfig = {
  completed:   { label: 'Concluído',     icon: CheckCircle, badge: 'bg-emerald-100 text-emerald-700 border border-emerald-200', bar: 'from-emerald-400 to-teal-500' },
  in_progress: { label: 'Em andamento',  icon: PlayCircle,  badge: 'bg-violet-100 text-violet-700 border border-violet-200',   bar: 'from-violet-500 to-indigo-500' },
  not_started: { label: 'Não iniciado',  icon: Circle,      badge: 'bg-slate-100 text-slate-500 border border-slate-200',      bar: '' },
}

const categoryColors: Record<string, string> = {
  Frontend: 'bg-blue-100 text-blue-700', Backend: 'bg-orange-100 text-orange-700',
  Linguagens: 'bg-purple-100 text-purple-700', Design: 'bg-pink-100 text-pink-700',
  Cloud: 'bg-cyan-100 text-cyan-700', DevOps: 'bg-amber-100 text-amber-700',
}

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const navigate = useNavigate()
  const { label, icon: Icon, badge, bar } = statusConfig[course.status]
  const catColor = categoryColors[course.category] ?? 'bg-slate-100 text-slate-600'

  return (
    <div
      onClick={() => navigate(`/courses/${course.id}`)}
      className="bg-white rounded-3xl overflow-hidden card-hover border border-white shadow-md animate-fade-up cursor-pointer"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="relative overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${catColor}`}>{course.category}</span>
        {course.status === 'completed' && (
          <div className="absolute top-3 right-3 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/40">
            <CheckCircle size={16} className="text-white" />
          </div>
        )}
        {course.status === 'in_progress' && (
          <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg,#8b5cf6,#6366f1)' }}>
            <Zap size={14} className="text-white" />
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm flex items-center gap-1">
          <PlayCircle size={11} /> Assistir
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-slate-800 text-sm leading-snug mb-1.5 line-clamp-2">{course.title}</h3>
        <p className="text-slate-400 text-xs mb-3 line-clamp-2">{course.description}</p>
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
          <span className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg"><Clock size={11} className="text-violet-400" />{course.duration}</span>
          <span className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg"><BookOpen size={11} className="text-blue-400" />{course.totalLessons} aulas</span>
        </div>
        {course.status !== 'not_started' && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-400">{course.completedLessons}/{course.totalLessons} aulas</span>
              <span className="font-bold text-slate-600">{course.progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden progress-bar">
              <div className={`h-full rounded-full bg-gradient-to-r ${bar} animate-progress`} style={{ width: `${course.progress}%` }} />
            </div>
          </div>
        )}
        <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${badge}`}>
          <Icon size={12} />{label}
        </div>
      </div>
    </div>
  )
}
