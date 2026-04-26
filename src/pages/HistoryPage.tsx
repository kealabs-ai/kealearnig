import { Calendar, CheckCircle, PlayCircle, BookOpen, Star } from 'lucide-react'
import { useProgress } from '../contexts/ProgressContext'
import { mockHistory } from '../data/mock'

const getActionStyle = (action: string) => {
  if (action.includes('concluído') || action.includes('Concluído') || action.includes('🎉'))
    return { icon: CheckCircle, gradient: 'from-emerald-400 to-teal-500', bg: 'from-emerald-50 to-teal-50', text: 'text-emerald-700', dot: 'bg-emerald-400' }
  if (action.includes('Iniciou') || action.includes('Matriculou'))
    return { icon: Star, gradient: 'from-amber-400 to-orange-500', bg: 'from-amber-50 to-orange-50', text: 'text-amber-700', dot: 'bg-amber-400' }
  return { icon: PlayCircle, gradient: 'from-violet-500 to-indigo-500', bg: 'from-violet-50 to-indigo-50', text: 'text-violet-700', dot: 'bg-violet-400' }
}

export function HistoryPage() {
  const { history: liveHistory } = useProgress()
  const allHistory = [...liveHistory, ...mockHistory]

  const grouped = allHistory.reduce<Record<string, typeof allHistory>>((acc, entry) => {
    const date = new Date(entry.date).toLocaleDateString('pt-BR', {
      weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
    })
    if (!acc[date]) acc[date] = []
    acc[date].push(entry)
    return acc
  }, {})

  let globalIndex = 0

  return (
    <div className="p-4 sm:p-6 md:p-8">

      <div className="flex items-center gap-3 mb-5 sm:mb-7 animate-fade-up">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>
          <BookOpen size={17} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800">Histórico</h1>
          <p className="text-slate-400 text-xs sm:text-sm">{allHistory.length} atividades registradas</p>
        </div>
      </div>

      <div className="flex gap-2 sm:gap-3 mb-5 sm:mb-7 flex-wrap animate-fade-up delay-100">
        {[
          { label: 'Aulas concluídas',   count: allHistory.filter(h => h.action.includes('Aula')).length,                                              color: 'bg-violet-100 text-violet-700 border-violet-200' },
          { label: 'Cursos finalizados', count: allHistory.filter(h => h.action.includes('Curso concluído') || h.action.includes('🎉')).length,        color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
          { label: 'Matrículas',         count: allHistory.filter(h => h.action.includes('Matriculou') || h.action.includes('Iniciou')).length,        color: 'bg-amber-100 text-amber-700 border-amber-200' },
        ].map(pill => (
          <div key={pill.label} className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl border text-xs sm:text-sm font-semibold ${pill.color}`}>
            <span className="font-extrabold">{pill.count}</span>
            {pill.label}
          </div>
        ))}
      </div>

      <div className="space-y-5 sm:space-y-7 max-w-2xl">
        {Object.entries(grouped).map(([date, entries]) => (
          <div key={date} className="animate-fade-up" style={{ animationDelay: `${globalIndex * 0.05}s` }}>
            <div className="flex items-center gap-2 sm:gap-3 mb-3">
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #e0e7ff, #ede9fe)' }}>
                <Calendar size={12} className="text-indigo-500" />
              </div>
              <span className="text-xs font-bold text-slate-500 capitalize truncate">{date}</span>
              <div className="flex-1 h-px bg-slate-100 min-w-0" />
            </div>
            <div className="space-y-2 pl-3 border-l-2 border-slate-100 ml-3">
              {entries.map((entry) => {
                const style = getActionStyle(entry.action)
                const Icon = style.icon
                globalIndex++
                return (
                  <div key={entry.id}
                    className={`relative bg-gradient-to-r ${style.bg} rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white shadow-sm card-hover animate-fade-up`}
                    style={{ animationDelay: `${globalIndex * 0.06}s` }}>
                    <div className={`absolute -left-5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white ${style.dot}`} />
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br ${style.gradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
                        <Icon size={16} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs sm:text-sm font-bold ${style.text} leading-snug`}>{entry.action}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{entry.courseTitle}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className={`text-sm font-extrabold ${style.text}`}>{entry.progress}%</div>
                        <div className="text-xs text-slate-400">progresso</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
