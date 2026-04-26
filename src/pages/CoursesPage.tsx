import { useState } from 'react'
import { Search, BookOpen, Sparkles } from 'lucide-react'
import { CourseCard } from '../components/CourseCard'
import { useProgress } from '../contexts/ProgressContext'
import type { CourseStatus } from '../types'

const filters: { label: string; value: CourseStatus | 'all'; emoji: string; color: string; active: string }[] = [
  { label: 'Todos',         value: 'all',         emoji: '✨', color: 'border-slate-200 text-slate-600 bg-white',         active: 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white border-transparent shadow-lg shadow-indigo-200' },
  { label: 'Em andamento',  value: 'in_progress', emoji: '🔥', color: 'border-slate-200 text-slate-600 bg-white',         active: 'bg-gradient-to-r from-amber-400 to-orange-500 text-white border-transparent shadow-lg shadow-orange-200' },
  { label: 'Concluídos',    value: 'completed',   emoji: '✅', color: 'border-slate-200 text-slate-600 bg-white',         active: 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white border-transparent shadow-lg shadow-emerald-200' },
  { label: 'Não iniciados', value: 'not_started', emoji: '📖', color: 'border-slate-200 text-slate-600 bg-white',         active: 'bg-gradient-to-r from-slate-500 to-slate-600 text-white border-transparent shadow-lg shadow-slate-200' },
]

export function CoursesPage() {
  const { courses: mockCourses } = useProgress()
  const [filter, setFilter] = useState<CourseStatus | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = mockCourses.filter(c => {
    const matchStatus = filter === 'all' || c.status === filter
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  return (
    <div className="p-4 sm:p-6 md:p-8">

      {/* Header */}
      <div className="flex items-start justify-between mb-5 sm:mb-7 animate-fade-up">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <BookOpen size={16} className="text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800">Meus Cursos</h1>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm ml-10">{mockCourses.length} cursos na sua biblioteca</p>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold text-amber-700 animate-fade-up delay-100 whitespace-nowrap">
          <Sparkles size={12} /> {mockCourses.filter(c => c.status === 'completed').length} concluídos
        </div>
      </div>

      {/* Search */}
      <div className="mb-3 animate-fade-up delay-100">
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #e0e7ff, #ede9fe)' }}>
            <Search size={13} className="text-indigo-500" />
          </div>
          <input
            type="text"
            placeholder="Buscar por título ou categoria..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-13 pr-4 py-3 border-2 border-slate-100 rounded-2xl text-sm focus:outline-none focus:border-indigo-400 transition-colors bg-white shadow-sm"
          />
        </div>
      </div>

      {/* Filters — horizontal scroll on mobile */}
      <div className="flex gap-2 mb-5 sm:mb-7 overflow-x-auto pb-1 animate-fade-up delay-150 scrollbar-hide">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border-2 transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
              filter === f.value ? f.active : f.color
            }`}
          >
            <span>{f.emoji}</span>
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid — 1 col mobile, 2 col sm, 3 col lg */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 sm:py-20 animate-scale-in">
          <div className="text-5xl sm:text-6xl mb-4">🔍</div>
          <p className="font-bold text-slate-600 text-base sm:text-lg">Nenhum curso encontrado</p>
          <p className="text-slate-400 text-sm mt-1">Tente outro filtro ou termo de busca</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
