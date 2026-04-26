import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, CheckCircle, PlayCircle, Lock, ChevronDown, ChevronUp,
  Clock, BookOpen, Award, Zap, RotateCcw, Play,
} from 'lucide-react'
import { useProgress } from '../contexts/ProgressContext'
import type { Lesson } from '../types'

export function CoursePlayerPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { courses, markLesson, isLessonDone } = useProgress()
  const course = courses.find(c => c.id === id)

  const allLessons = course?.modules.flatMap(m => m.lessons) ?? []

  // Seleciona a aula inicial conforme status
  const getInitialLesson = (): Lesson | undefined => {
    if (!course) return undefined
    if (course.status === 'completed') return allLessons[0]          // assistir novamente: começa do início
    if (course.status === 'not_started') return allLessons[0]        // iniciar: primeira aula
    return allLessons.find(l => !isLessonDone(l.id)) ?? allLessons[0] // continuar: próxima não assistida
  }

  const [activeLesson, setActiveLesson] = useState<Lesson | undefined>(getInitialLesson)
  const [started, setStarted] = useState(course?.status !== 'not_started')
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(
    Object.fromEntries((course?.modules ?? []).map(m => [m.id, true]))
  )

  if (!course) return (
    <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
      <div className="text-5xl mb-4">😕</div>
      <p className="font-bold text-slate-600">Curso não encontrado</p>
      <button onClick={() => navigate('/courses')} className="mt-4 text-indigo-600 text-sm font-semibold">← Voltar</button>
    </div>
  )

  const handleMark = () => {
    if (!activeLesson || isLessonDone(activeLesson.id)) return
    markLesson(course.id, activeLesson.id, activeLesson.title)
    const idx = allLessons.findIndex(l => l.id === activeLesson.id)
    if (idx < allLessons.length - 1) setActiveLesson(allLessons[idx + 1])
  }

  const handleStart = () => {
    setStarted(true)
    setActiveLesson(allLessons[0])
  }

  const handleRewatch = () => {
    setStarted(true)
    setActiveLesson(allLessons[0])
  }

  const handleContinue = () => {
    setStarted(true)
    const next = allLessons.find(l => !isLessonDone(l.id)) ?? allLessons[0]
    setActiveLesson(next)
  }

  const toggleModule = (mid: string) =>
    setOpenModules(p => ({ ...p, [mid]: !p[mid] }))

  const lessonDone = activeLesson ? isLessonDone(activeLesson.id) : false

  // ── CTA button por status ──────────────────────────────────────
  const CtaButton = () => {
    if (course.status === 'completed') return (
      <button onClick={handleRewatch}
        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
        style={{ background: 'linear-gradient(135deg,#10b981,#14b8a6)' }}>
        <RotateCcw size={15} /> Assistir novamente
      </button>
    )
    if (course.status === 'not_started') return (
      <button onClick={handleStart}
        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
        style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
        <Play size={15} /> Iniciar curso
      </button>
    )
    return (
      <button onClick={handleContinue}
        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
        style={{ background: 'linear-gradient(135deg,#f59e0b,#f97316)' }}>
        <Zap size={15} /> Continuar assistindo
      </button>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-full bg-slate-50">

      {/* ── Main ── */}
      <div className="flex-1 min-w-0">

        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-100 px-4 sm:px-6 py-3 flex items-center gap-3">
          <button onClick={() => navigate('/courses')}
            className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 text-sm font-medium transition-colors">
            <ArrowLeft size={16} /> Meus Cursos
          </button>
          <span className="text-slate-300">/</span>
          <span className="text-slate-700 text-sm font-semibold truncate">{course.title}</span>
        </div>

        {/* ── Tela de apresentação (não iniciado / botão CTA) ── */}
        {!started ? (
          <div className="p-4 sm:p-8">
            <div className="max-w-3xl mx-auto">
              <div className="relative rounded-3xl overflow-hidden mb-6 shadow-xl">
                <img src={course.thumbnail} alt={course.title} className="w-full h-56 sm:h-72 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-xs font-bold bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full mb-3 inline-block">
                    {course.category}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">{course.title}</h1>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-5">
                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#e0e7ff,#ede9fe)' }}>
                      <BookOpen size={15} className="text-indigo-600" />
                    </div>
                    <span><strong>{course.totalLessons}</strong> aulas</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)' }}>
                      <Clock size={15} className="text-amber-600" />
                    </div>
                    <span><strong>{course.duration}</strong> de conteúdo</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#d1fae5,#a7f3d0)' }}>
                      <Award size={15} className="text-emerald-600" />
                    </div>
                    <span>Certificado de conclusão</span>
                  </div>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-6">{course.description}</p>

                <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-2xl">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.instructor}`}
                    alt={course.instructor} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="text-xs text-slate-400">Instrutor</p>
                    <p className="font-bold text-slate-700 text-sm">{course.instructor}</p>
                  </div>
                </div>

                <CtaButton />
              </div>

              {/* Módulos preview */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100">
                  <h2 className="font-bold text-slate-800">Conteúdo do Curso</h2>
                  <p className="text-slate-400 text-xs mt-0.5">{course.modules.length} módulos · {course.totalLessons} aulas</p>
                </div>
                {course.modules.map(mod => (
                  <div key={mod.id} className="border-b border-slate-50 last:border-0">
                    <div className="flex items-center justify-between px-5 py-3 bg-slate-50">
                      <p className="text-sm font-bold text-slate-700">{mod.title}</p>
                      <span className="text-xs text-slate-400">{mod.lessons.length} aulas</span>
                    </div>
                    {mod.lessons.map(l => (
                      <div key={l.id} className="flex items-center gap-3 px-5 py-2.5 border-t border-slate-50">
                        <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                          {l.isFree ? <Play size={10} className="text-slate-500" /> : <Lock size={9} className="text-slate-400" />}
                        </div>
                        <span className="text-xs text-slate-600 flex-1">{l.title}</span>
                        <span className="text-xs text-slate-400">{l.duration}</span>
                        {l.isFree && <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-semibold">Grátis</span>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* ── Player ── */}
            <div className="bg-black aspect-video w-full">
              {activeLesson ? (
                <iframe key={activeLesson.id} src={activeLesson.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40">
                  <PlayCircle size={64} />
                </div>
              )}
            </div>

            {/* Lesson info + mark button */}
            {activeLesson && (
              <div className="p-4 sm:p-6 bg-white border-b border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h1 className="text-lg sm:text-xl font-extrabold text-slate-800">{activeLesson.title}</h1>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Clock size={12} />{activeLesson.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen size={12} />{course.instructor}</span>
                    </div>
                  </div>
                  <button onClick={handleMark} disabled={lessonDone}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold transition-all flex-shrink-0 ${
                      lessonDone ? 'bg-emerald-100 text-emerald-700 cursor-default' : 'text-white hover:-translate-y-0.5 hover:shadow-lg'
                    }`}
                    style={lessonDone ? {} : { background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
                    {lessonDone ? <><CheckCircle size={16} /> Concluída</> : <><Zap size={16} /> Marcar como concluída</>}
                  </button>
                </div>
              </div>
            )}

            {/* Progress bar */}
            <div className="px-4 sm:px-6 py-4 bg-white">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-semibold">{course.completedLessons}/{course.totalLessons} aulas concluídas</span>
                <span className="font-bold text-indigo-600">{course.progress}%</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${course.progress}%`, background: 'linear-gradient(90deg,#8b5cf6,#6366f1)' }} />
              </div>
              {course.progress === 100 && (
                <div className="mt-3 flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl animate-slide-down">
                  <Award size={20} className="text-emerald-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-emerald-800">Parabéns! Curso concluído 🎉</p>
                    <p className="text-xs text-emerald-600">Seu certificado está disponível na área de Certificados.</p>
                  </div>
                  <button onClick={() => navigate('/certificates')}
                    className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl transition-colors flex-shrink-0">
                    Ver certificado →
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ── Sidebar módulos ── */}
      <aside className="w-full lg:w-80 xl:w-96 bg-white border-t lg:border-t-0 lg:border-l border-slate-100 flex flex-col lg:h-screen lg:sticky lg:top-0 overflow-hidden">
        <div className="px-4 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-slate-800 text-sm">Conteúdo do Curso</h2>
            <p className="text-slate-400 text-xs mt-0.5">{course.modules.length} módulos · {course.totalLessons} aulas</p>
          </div>
          {!started && <CtaButton />}
        </div>

        <div className="flex-1 overflow-y-auto">
          {course.modules.map(mod => {
            const modDone = mod.lessons.filter(l => isLessonDone(l.id)).length
            const isOpen = openModules[mod.id]
            return (
              <div key={mod.id} className="border-b border-slate-50">
                <button onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">{mod.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{modDone}/{mod.lessons.length} aulas</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {modDone === mod.lessons.length && <CheckCircle size={14} className="text-emerald-500" />}
                    {isOpen ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-1">
                    {mod.lessons.map(lesson => {
                      const done = isLessonDone(lesson.id)
                      const isActive = activeLesson?.id === lesson.id
                      return (
                        <button key={lesson.id}
                          onClick={() => { setStarted(true); setActiveLesson(lesson) }}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all ${
                            isActive ? 'bg-indigo-50 border-r-2 border-indigo-500' : 'hover:bg-slate-50'
                          }`}>
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                            done ? 'bg-emerald-500' : isActive ? 'bg-indigo-500' : 'bg-slate-200'
                          }`}>
                            {done ? <CheckCircle size={13} className="text-white" />
                              : isActive ? <PlayCircle size={13} className="text-white" />
                              : <Lock size={11} className="text-slate-400" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs font-medium truncate ${isActive ? 'text-indigo-700' : done ? 'text-slate-500' : 'text-slate-700'}`}>
                              {lesson.title}
                            </p>
                            <p className="text-xs text-slate-400">{lesson.duration}</p>
                          </div>
                          {lesson.isFree && !done && (
                            <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-md font-semibold flex-shrink-0">Grátis</span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </aside>
    </div>
  )
}
