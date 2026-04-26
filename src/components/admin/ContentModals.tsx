import { X, User, Mail, CreditCard, BookOpen, DollarSign, Clock, Package, Check, Plus, Trash2, GripVertical, Video, Link as LinkIcon } from 'lucide-react'
import { Field, Input, Select, Toggle } from './FormComponents'
import { useState } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title: string
}

function Modal({ isOpen, onClose, children, title }: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-up" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors">
            <X size={16} className="text-slate-500" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

interface UserModalProps {
  isOpen: boolean
  onClose: () => void
  user?: any
}

export function UserModal({ isOpen, onClose, user }: UserModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={user ? 'Editar Usuário' : 'Novo Usuário'}>
      <form className="p-6 space-y-4">
        <Field label="Nome Completo">
          <Input icon={<User size={14} />} placeholder="Digite o nome" defaultValue={user?.name} />
        </Field>
        <Field label="E-mail">
          <Input icon={<Mail size={14} />} type="email" placeholder="email@exemplo.com" defaultValue={user?.email} />
        </Field>
        <Field label="Plano">
          <Select defaultValue={user?.plan || 'free'}>
            <option value="free">Free</option>
            <option value="basic">Basic</option>
            <option value="pro">Pro</option>
            <option value="enterprise">Enterprise</option>
          </Select>
        </Field>
        <Field label="Status">
          <Select defaultValue={user?.status || 'active'}>
            <option value="active">Ativo</option>
            <option value="inactive">Inativo</option>
            <option value="suspended">Suspenso</option>
          </Select>
        </Field>
        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors">
            Cancelar
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
            {user ? 'Salvar' : 'Criar'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

interface CourseModalProps {
  isOpen: boolean
  onClose: () => void
  course?: any
}

interface Lesson {
  id: string
  title: string
  description: string
  videoProvider: 'youtube' | 'vimeo' | 'pandavideo' | 'bunny' | 'custom'
  videoUrl: string
  duration: string
  order: number
  isFree: boolean
}

interface Module {
  id: string
  title: string
  order: number
  lessons: Lesson[]
}

export function CourseModal({ isOpen, onClose, course }: CourseModalProps) {
  const [modules, setModules] = useState<Module[]>(course?.modules || [])
  const [activeTab, setActiveTab] = useState<'info' | 'modules'>('info')

  const addModule = () => {
    const newModule: Module = {
      id: `mod-${Date.now()}`,
      title: '',
      order: modules.length + 1,
      lessons: []
    }
    setModules([...modules, newModule])
  }

  const removeModule = (moduleId: string) => {
    setModules(modules.filter(m => m.id !== moduleId))
  }

  const updateModule = (moduleId: string, field: string, value: any) => {
    setModules(modules.map(m => m.id === moduleId ? { ...m, [field]: value } : m))
  }

  const addLesson = (moduleId: string) => {
    const module = modules.find(m => m.id === moduleId)
    if (!module) return
    
    const newLesson: Lesson = {
      id: `lesson-${Date.now()}`,
      title: '',
      description: '',
      videoProvider: 'youtube',
      videoUrl: '',
      duration: '',
      order: module.lessons.length + 1,
      isFree: false
    }
    
    setModules(modules.map(m => 
      m.id === moduleId ? { ...m, lessons: [...m.lessons, newLesson] } : m
    ))
  }

  const removeLesson = (moduleId: string, lessonId: string) => {
    setModules(modules.map(m => 
      m.id === moduleId ? { ...m, lessons: m.lessons.filter(l => l.id !== lessonId) } : m
    ))
  }

  const updateLesson = (moduleId: string, lessonId: string, field: string, value: any) => {
    setModules(modules.map(m => 
      m.id === moduleId ? {
        ...m,
        lessons: m.lessons.map(l => l.id === lessonId ? { ...l, [field]: value } : l)
      } : m
    ))
  }

  const moveModule = (index: number, direction: 'up' | 'down') => {
    const newModules = [...modules]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= newModules.length) return
    
    [newModules[index], newModules[targetIndex]] = [newModules[targetIndex], newModules[index]]
    newModules.forEach((m, i) => m.order = i + 1)
    setModules(newModules)
  }

  const moveLesson = (moduleId: string, lessonIndex: number, direction: 'up' | 'down') => {
    setModules(modules.map(m => {
      if (m.id !== moduleId) return m
      
      const newLessons = [...m.lessons]
      const targetIndex = direction === 'up' ? lessonIndex - 1 : lessonIndex + 1
      if (targetIndex < 0 || targetIndex >= newLessons.length) return m
      
      [newLessons[lessonIndex], newLessons[targetIndex]] = [newLessons[targetIndex], newLessons[lessonIndex]]
      newLessons.forEach((l, i) => l.order = i + 1)
      
      return { ...m, lessons: newLessons }
    }))
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={course ? 'Editar Curso' : 'Novo Curso'}>
      <div className="border-b border-slate-100">
        <div className="flex gap-1 px-6">
          <button
            type="button"
            onClick={() => setActiveTab('info')}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'info'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Informações Básicas
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('modules')}
            className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'modules'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Módulos e Aulas
          </button>
        </div>
      </div>

      <form className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
        {activeTab === 'info' ? (
          <>
            <Field label="Título do Curso">
              <Input icon={<BookOpen size={14} />} placeholder="Digite o título" defaultValue={course?.title} />
            </Field>
            <Field label="Descrição">
              <textarea 
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors min-h-[80px]"
                placeholder="Descreva o curso..."
                defaultValue={course?.description}
              />
            </Field>
            <Field label="Instrutor">
              <Input icon={<User size={14} />} placeholder="Nome do instrutor" defaultValue={course?.instructor} />
            </Field>
            <Field label="Categoria">
              <Select defaultValue={course?.category || 'Frontend'}>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="DevOps">DevOps</option>
                <option value="Design">Design</option>
                <option value="Cloud">Cloud</option>
                <option value="Linguagens">Linguagens</option>
              </Select>
            </Field>
            <Field label="Thumbnail URL">
              <Input icon={<LinkIcon size={14} />} placeholder="https://..." defaultValue={course?.thumbnail} />
            </Field>
            <Field label="Status">
              <Select defaultValue={course?.status || 'draft'}>
                <option value="draft">Rascunho</option>
                <option value="published">Publicado</option>
                <option value="archived">Arquivado</option>
              </Select>
            </Field>
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600">Organize os módulos e aulas do curso</p>
              <button
                type="button"
                onClick={addModule}
                className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-lg"
                style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
              >
                <Plus size={12} /> Adicionar Módulo
              </button>
            </div>

            {modules.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                Nenhum módulo adicionado. Clique em "Adicionar Módulo" para começar.
              </div>
            ) : (
              modules.map((module, moduleIndex) => (
                <div key={module.id} className="border-2 border-slate-100 rounded-xl p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="flex flex-col gap-1 mt-2">
                      <button
                        type="button"
                        onClick={() => moveModule(moduleIndex, 'up')}
                        disabled={moduleIndex === 0}
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <GripVertical size={14} className="text-slate-400" />
                      </button>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder={`Módulo ${module.order}: Nome do módulo`}
                          value={module.title}
                          onChange={(e) => updateModule(module.id, 'title', e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => removeModule(module.id)}
                          className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors flex-shrink-0"
                        >
                          <Trash2 size={14} className="text-red-600" />
                        </button>
                      </div>

                      <div className="pl-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold text-slate-600">Aulas</p>
                          <button
                            type="button"
                            onClick={() => addLesson(module.id)}
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                          >
                            <Plus size={12} /> Adicionar Aula
                          </button>
                        </div>

                        {module.lessons.map((lesson, lessonIndex) => (
                          <div key={lesson.id} className="bg-slate-50 rounded-lg p-3 space-y-2">
                            <div className="flex items-start gap-2">
                              <div className="flex flex-col gap-1 mt-2">
                                <button
                                  type="button"
                                  onClick={() => moveLesson(module.id, lessonIndex, 'up')}
                                  disabled={lessonIndex === 0}
                                  className="w-5 h-5 rounded flex items-center justify-center hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                  <GripVertical size={12} className="text-slate-400" />
                                </button>
                              </div>
                              <div className="flex-1 space-y-2">
                                <div className="flex gap-2">
                                  <Input
                                    placeholder="Título da aula"
                                    value={lesson.title}
                                    onChange={(e) => updateLesson(module.id, lesson.id, 'title', e.target.value)}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => removeLesson(module.id, lesson.id)}
                                    className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors flex-shrink-0"
                                  >
                                    <Trash2 size={12} className="text-red-600" />
                                  </button>
                                </div>
                                <textarea
                                  className="w-full px-3 py-2 border-2 border-slate-100 rounded-lg text-xs focus:outline-none focus:border-indigo-400 bg-white transition-colors"
                                  placeholder="Descrição da aula..."
                                  rows={2}
                                  value={lesson.description}
                                  onChange={(e) => updateLesson(module.id, lesson.id, 'description', e.target.value)}
                                />
                                <div className="grid grid-cols-2 gap-2">
                                  <Select
                                    value={lesson.videoProvider}
                                    onChange={(e) => updateLesson(module.id, lesson.id, 'videoProvider', e.target.value)}
                                    className="text-xs"
                                  >
                                    <option value="youtube">YouTube</option>
                                    <option value="vimeo">Vimeo</option>
                                    <option value="pandavideo">Panda Video</option>
                                    <option value="bunny">Bunny CDN</option>
                                    <option value="custom">CDN Customizado</option>
                                  </Select>
                                  <Input
                                    placeholder="Duração (ex: 10:30)"
                                    value={lesson.duration}
                                    onChange={(e) => updateLesson(module.id, lesson.id, 'duration', e.target.value)}
                                    className="text-xs"
                                  />
                                </div>
                                <Input
                                  icon={<Video size={12} />}
                                  placeholder="URL do vídeo"
                                  value={lesson.videoUrl}
                                  onChange={(e) => updateLesson(module.id, lesson.id, 'videoUrl', e.target.value)}
                                  className="text-xs"
                                />
                                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={lesson.isFree}
                                    onChange={(e) => updateLesson(module.id, lesson.id, 'isFree', e.target.checked)}
                                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                  />
                                  Aula gratuita (preview)
                                </label>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </form>

      <div className="sticky bottom-0 bg-white border-t border-slate-100 px-6 py-4 flex gap-3">
        <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors">
          Cancelar
        </button>
        <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
          {course ? 'Salvar Alterações' : 'Criar Curso'}
        </button>
      </div>
    </Modal>
  )
}

interface PlanModalProps {
  isOpen: boolean
  onClose: () => void
  plan?: any
}

export function PlanModal({ isOpen, onClose, plan }: PlanModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={plan ? 'Editar Plano' : 'Novo Plano'}>
      <form className="p-6 space-y-4">
        <Field label="Nome do Plano">
          <Input icon={<Package size={14} />} placeholder="Ex: Premium" defaultValue={plan?.name} />
        </Field>
        <Field label="Preço Mensal (R$)">
          <Input icon={<DollarSign size={14} />} type="number" placeholder="0.00" defaultValue={plan?.price} />
        </Field>
        <Field label="Recursos (um por linha)">
          <textarea 
            className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors min-h-[120px]"
            placeholder="Digite os recursos do plano..."
            defaultValue={plan?.features?.join('\n')}
          />
        </Field>
        <Toggle checked={plan?.isPopular || false} onChange={() => {}} label="Marcar como Popular" />
        <Toggle checked={plan?.isActive !== false} onChange={() => {}} label="Plano Ativo" />
        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors">
            Cancelar
          </button>
          <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
            {plan ? 'Salvar' : 'Criar'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

interface ViewModalProps {
  isOpen: boolean
  onClose: () => void
  data: any
  type: 'user' | 'course'
}

export function ViewModal({ isOpen, onClose, data, type }: ViewModalProps) {
  if (!data) return null

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={type === 'user' ? 'Detalhes do Usuário' : 'Detalhes do Curso'}>
      <div className="p-6 space-y-4">
        {type === 'user' ? (
          <>
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <img src={data.avatar} alt={data.name} className="w-16 h-16 rounded-full" />
              <div>
                <h3 className="font-bold text-slate-800">{data.name}</h3>
                <p className="text-sm text-slate-500">{data.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">Plano</p>
                <p className="text-sm font-semibold text-slate-800 capitalize">{data.plan}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <p className="text-sm font-semibold text-slate-800 capitalize">{data.status}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Cursos Matriculados</p>
                <p className="text-sm font-semibold text-slate-800">{data.enrolledCourses}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Cursos Concluídos</p>
                <p className="text-sm font-semibold text-slate-800">{data.completedCourses}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-500 mb-1">Último Acesso</p>
                <p className="text-sm font-semibold text-slate-800">{new Date(data.lastAccess).toLocaleString('pt-BR')}</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start gap-4 pb-4 border-b border-slate-100">
              <img src={data.thumbnail} alt={data.title} className="w-24 h-16 rounded-lg object-cover" />
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">{data.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{data.instructor}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">Status</p>
                <p className="text-sm font-semibold text-slate-800 capitalize">{data.status}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Duração</p>
                <p className="text-sm font-semibold text-slate-800">{data.duration}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Alunos</p>
                <p className="text-sm font-semibold text-slate-800">{data.students.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Avaliação</p>
                <p className="text-sm font-semibold text-slate-800">{data.rating > 0 ? `⭐ ${data.rating}` : '—'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-slate-500 mb-1">Receita Total</p>
                <p className="text-sm font-semibold text-emerald-600">
                  {data.revenue > 0 ? `R$ ${data.revenue.toLocaleString('pt-BR')}` : '—'}
                </p>
              </div>
            </div>
          </>
        )}
        <button onClick={onClose} className="w-full px-4 py-2.5 border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors mt-4">
          Fechar
        </button>
      </div>
    </Modal>
  )
}

interface DeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  itemName: string
  itemType: string
}

export function DeleteModal({ isOpen, onClose, onConfirm, itemName, itemType }: DeleteModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Exclusão">
      <div className="p-6 space-y-4">
        <p className="text-sm text-slate-600">
          Tem certeza que deseja excluir {itemType} <span className="font-bold text-slate-800">{itemName}</span>?
        </p>
        <p className="text-xs text-red-600 bg-red-50 p-3 rounded-lg">
          ⚠️ Esta ação não pode ser desfeita.
        </p>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:border-slate-300 transition-colors">
            Cancelar
          </button>
          <button onClick={onConfirm} className="flex-1 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-red-600 hover:bg-red-700 transition-colors">
            Excluir
          </button>
        </div>
      </div>
    </Modal>
  )
}
