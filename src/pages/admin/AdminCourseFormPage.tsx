import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Save, Plus, Trash2, GripVertical,
  BookOpen, Video, ChevronDown, ChevronUp, ImageIcon, Tag,
} from 'lucide-react'
import { mockAdminCourses } from '../../data/mock'
import type { CourseModule, Lesson } from '../../types'

const categories = ['Frontend', 'Backend', 'Linguagens', 'Design', 'Cloud', 'DevOps', 'Mobile', 'Data Science', 'Segurança']
const levels = ['Iniciante', 'Intermediário', 'Avançado']

const emptyLesson = (moduleId: string, order: number): Lesson => ({
  id: `${moduleId}-l${Date.now()}-${order}`,
  title: '', duration: '10:00', videoUrl: '', order, isFree: order === 1,
})

const emptyModule = (order: number): CourseModule => ({
  id: `m${Date.now()}-${order}`,
  title: '', order,
  lessons: [emptyLesson(`m${Date.now()}-${order}`, 1)],
})

export function AdminCourseFormPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const existing = id ? mockAdminCourses.find(c => c.id === id) : null

  const [saved, setSaved] = useState(false)
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({})

  // ── Form state ─────────────────────────────────────────────────
  const [title, setTitle] = useState(existing?.title ?? '')
  const [description, setDescription] = useState('')
  const [instructor, setInstructor] = useState(existing?.instructor ?? '')
  const [category, setCategory] = useState(existing?.category ?? 'Frontend')
  const [level, setLevel] = useState('Iniciante')
  const [thumbnail, setThumbnail] = useState(existing?.thumbnail ?? '')
  const [duration, setDuration] = useState(existing?.duration ?? '')
  const [price, setPrice] = useState('0')
  const [status, setStatus] = useState<'published' | 'draft'>(existing?.status === 'published' ? 'published' : 'draft')
  const [modules, setModules] = useState<CourseModule[]>(
    existing?.modules?.length ? existing.modules : [emptyModule(1)]
  )

  // ── Module helpers ─────────────────────────────────────────────
  const addModule = () => {
    const mod = emptyModule(modules.length + 1)
    setModules(p => [...p, mod])
    setOpenModules(p => ({ ...p, [mod.id]: true }))
  }

  const removeModule = (mid: string) =>
    setModules(p => p.filter(m => m.id !== mid))

  const updateModule = (mid: string, title: string) =>
    setModules(p => p.map(m => m.id === mid ? { ...m, title } : m))

  const toggleModule = (mid: string) =>
    setOpenModules(p => ({ ...p, [mid]: !p[mid] }))

  // ── Lesson helpers ─────────────────────────────────────────────
  const addLesson = (mid: string) =>
    setModules(p => p.map(m => m.id === mid
      ? { ...m, lessons: [...m.lessons, emptyLesson(mid, m.lessons.length + 1)] }
      : m))

  const removeLesson = (mid: string, lid: string) =>
    setModules(p => p.map(m => m.id === mid
      ? { ...m, lessons: m.lessons.filter(l => l.id !== lid) }
      : m))

  const updateLesson = (mid: string, lid: string, field: keyof Lesson, value: string | boolean | number) =>
    setModules(p => p.map(m => m.id === mid
      ? { ...m, lessons: m.lessons.map(l => l.id === lid ? { ...l, [field]: value } : l) }
      : m))

  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => { setSaved(false); navigate('/admin/courses') }, 1500)
  }

  return (
    <div className="max-w-4xl space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 animate-fade-up">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/admin/courses')}
            className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors shadow-sm">
            <ArrowLeft size={16} className="text-slate-600" />
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800">{existing ? 'Editar Curso' : 'Novo Curso'}</h1>
            <p className="text-slate-400 text-xs mt-0.5">{totalLessons} aulas em {modules.length} módulos</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <select value={status} onChange={e => setStatus(e.target.value as 'published' | 'draft')}
            className="text-xs font-semibold px-3 py-2 border-2 border-slate-100 rounded-xl bg-white focus:outline-none focus:border-indigo-400">
            <option value="draft">📝 Rascunho</option>
            <option value="published">🚀 Publicado</option>
          </select>
          <button onClick={handleSave}
            className="flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-lg"
            style={{ background: saved ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
            <Save size={13} /> {saved ? 'Salvo! ✓' : 'Salvar Curso'}
          </button>
        </div>
      </div>

      {/* Informações básicas */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-100">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
            <BookOpen size={15} className="text-white" />
          </div>
          <h2 className="font-bold text-slate-800 text-sm">Informações Básicas</h2>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Título do Curso *</label>
              <input value={title} onChange={e => setTitle(e.target.value)}
                placeholder="Ex: React do Zero ao Avançado"
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Descrição</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)}
                rows={3} placeholder="Descreva o que o aluno vai aprender..."
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors resize-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Instrutor *</label>
              <input value={instructor} onChange={e => setInstructor(e.target.value)}
                placeholder="Nome do instrutor"
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Carga Horária</label>
              <input value={duration} onChange={e => setDuration(e.target.value)}
                placeholder="Ex: 42h"
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Categoria</label>
              <div className="relative">
                <Tag size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <select value={category} onChange={e => setCategory(e.target.value)}
                  className="w-full pl-8 pr-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 appearance-none">
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nível</label>
              <select value={level} onChange={e => setLevel(e.target.value)}
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50">
                {levels.map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Preço (R$)</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)}
                min="0" placeholder="0 = gratuito"
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-150">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#f59e0b,#f97316)' }}>
            <ImageIcon size={15} className="text-white" />
          </div>
          <h2 className="font-bold text-slate-800 text-sm">Thumbnail do Curso</h2>
        </div>
        <div className="p-5">
          <div className="flex gap-4 items-start">
            <div className="w-40 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 border-2 border-slate-200">
              {thumbnail
                ? <img src={thumbnail} alt="thumbnail" className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center text-slate-300"><ImageIcon size={28} /></div>
              }
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">URL da Imagem</label>
              <input value={thumbnail} onChange={e => setThumbnail(e.target.value)}
                placeholder="https://exemplo.com/imagem.jpg"
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors" />
              <p className="text-xs text-slate-400 mt-1.5">Recomendado: 1280×720px (16:9), JPG ou PNG</p>
            </div>
          </div>
        </div>
      </div>

      {/* Módulos e Aulas */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-200">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#8b5cf6,#6366f1)' }}>
              <Video size={15} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-800 text-sm">Módulos & Aulas</h2>
              <p className="text-slate-400 text-xs">{modules.length} módulos · {totalLessons} aulas</p>
            </div>
          </div>
          <button onClick={addModule}
            className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-xl"
            style={{ background: 'linear-gradient(135deg,#8b5cf6,#6366f1)' }}>
            <Plus size={13} /> Módulo
          </button>
        </div>

        <div className="divide-y divide-slate-50">
          {modules.map((mod, mi) => {
            const isOpen = openModules[mod.id] !== false
            return (
              <div key={mod.id} className="animate-fade-up" style={{ animationDelay: `${mi * 0.05}s` }}>
                {/* Module header */}
                <div className="flex items-center gap-2 px-5 py-3 bg-slate-50">
                  <GripVertical size={14} className="text-slate-300 flex-shrink-0" />
                  <span className="text-xs font-bold text-slate-500 flex-shrink-0 w-6">M{mi + 1}</span>
                  <input
                    value={mod.title}
                    onChange={e => updateModule(mod.id, e.target.value)}
                    placeholder={`Módulo ${mi + 1}: Ex. Fundamentos`}
                    className="flex-1 px-3 py-1.5 border-2 border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:border-indigo-400 bg-white"
                  />
                  <button onClick={() => toggleModule(mod.id)}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 transition-colors flex-shrink-0">
                    {isOpen ? <ChevronUp size={13} className="text-slate-500" /> : <ChevronDown size={13} className="text-slate-500" />}
                  </button>
                  {modules.length > 1 && (
                    <button onClick={() => removeModule(mod.id)}
                      className="w-7 h-7 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center hover:bg-red-100 transition-colors flex-shrink-0">
                      <Trash2 size={12} className="text-red-500" />
                    </button>
                  )}
                </div>

                {/* Lessons */}
                {isOpen && (
                  <div className="px-5 py-3 space-y-2">
                    {mod.lessons.map((lesson, li) => (
                      <div key={lesson.id} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <GripVertical size={13} className="text-slate-300 flex-shrink-0" />
                        <span className="text-xs text-slate-400 flex-shrink-0 w-5">{li + 1}</span>

                        <input value={lesson.title}
                          onChange={e => updateLesson(mod.id, lesson.id, 'title', e.target.value)}
                          placeholder="Título da aula"
                          className="flex-1 min-w-0 px-2.5 py-1.5 border-2 border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-400 bg-white" />

                        <input value={lesson.duration}
                          onChange={e => updateLesson(mod.id, lesson.id, 'duration', e.target.value)}
                          placeholder="10:00"
                          className="w-16 px-2 py-1.5 border-2 border-slate-200 rounded-lg text-xs text-center focus:outline-none focus:border-indigo-400 bg-white flex-shrink-0" />

                        <input value={lesson.videoUrl}
                          onChange={e => updateLesson(mod.id, lesson.id, 'videoUrl', e.target.value)}
                          placeholder="URL do vídeo"
                          className="w-40 px-2.5 py-1.5 border-2 border-slate-200 rounded-lg text-xs focus:outline-none focus:border-indigo-400 bg-white flex-shrink-0 hidden sm:block" />

                        <label className="flex items-center gap-1 text-xs text-slate-500 flex-shrink-0 cursor-pointer">
                          <input type="checkbox" checked={lesson.isFree}
                            onChange={e => updateLesson(mod.id, lesson.id, 'isFree', e.target.checked)}
                            className="rounded" />
                          Grátis
                        </label>

                        {mod.lessons.length > 1 && (
                          <button onClick={() => removeLesson(mod.id, lesson.id)}
                            className="w-6 h-6 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors flex-shrink-0">
                            <Trash2 size={11} className="text-red-400" />
                          </button>
                        )}
                      </div>
                    ))}

                    <button onClick={() => addLesson(mod.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-3 py-2 rounded-xl hover:bg-indigo-50 transition-colors w-full">
                      <Plus size={13} /> Adicionar aula
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Save bottom */}
      <div className="flex justify-end gap-3 pb-6 animate-fade-up delay-300">
        <button onClick={() => navigate('/admin/courses')}
          className="px-5 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
          Cancelar
        </button>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
          style={{ background: saved ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
          <Save size={15} /> {saved ? 'Curso Salvo! ✓' : 'Salvar Curso'}
        </button>
      </div>
    </div>
  )
}
