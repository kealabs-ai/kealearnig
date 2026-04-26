import { useState } from 'react'
import { Search, Users, BookOpen, Package, Star, Check, Edit, Trash2, Eye } from 'lucide-react'
import { mockAdminStudents, mockAdminCourses, mockPlans } from '../../data/mock'
import { UserModal, CourseModal, PlanModal, ViewModal, DeleteModal } from '../../components/admin/ContentModals'

// ── Shared styles ──────────────────────────────────────────────
const planColors: Record<string, string> = {
  free: 'bg-slate-100 text-slate-600', basic: 'bg-blue-100 text-blue-700',
  pro: 'bg-violet-100 text-violet-700', enterprise: 'bg-amber-100 text-amber-700',
}
const statusColors: Record<string, string> = {
  active: 'bg-emerald-100 text-emerald-700', inactive: 'bg-slate-100 text-slate-500',
  suspended: 'bg-red-100 text-red-600',
}
const courseStatusColors: Record<string, string> = {
  published: 'bg-emerald-100 text-emerald-700', draft: 'bg-amber-100 text-amber-700',
  archived: 'bg-slate-100 text-slate-500',
}

// ── Users Page ─────────────────────────────────────────────────
export function UsersPage() {
  const [search, setSearch] = useState('')
  const [showUserModal, setShowUserModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  
  const filtered = mockAdminStudents.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleView = (user: any) => {
    setSelectedUser(user)
    setShowViewModal(true)
  }

  const handleEdit = (user: any) => {
    setSelectedUser(user)
    setShowUserModal(true)
  }

  const handleDelete = (user: any) => {
    setSelectedUser(user)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    console.log('Deletando usuário:', selectedUser)
    setShowDeleteModal(false)
    setSelectedUser(null)
  }

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-start justify-between gap-3 animate-fade-up">
        <div>
          <h1 className="text-xl font-extrabold text-slate-800">Usuários</h1>
          <p className="text-slate-400 text-sm mt-1">{mockAdminStudents.length} alunos cadastrados</p>
        </div>
        <button onClick={() => { setSelectedUser(null); setShowUserModal(true); }} className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-xl"
          style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
          <Users size={13} /> Novo Usuário
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-up delay-100">
        {[
          { label: 'Total', value: mockAdminStudents.length, color: 'text-indigo-600', bg: 'from-violet-50 to-indigo-50' },
          { label: 'Ativos', value: mockAdminStudents.filter(s => s.status === 'active').length, color: 'text-emerald-600', bg: 'from-emerald-50 to-teal-50' },
          { label: 'Inativos', value: mockAdminStudents.filter(s => s.status === 'inactive').length, color: 'text-slate-600', bg: 'from-slate-50 to-slate-100' },
          { label: 'Suspensos', value: mockAdminStudents.filter(s => s.status === 'suspended').length, color: 'text-red-600', bg: 'from-red-50 to-rose-50' },
        ].map(s => (
          <div key={s.label} className={`bg-gradient-to-br ${s.bg} rounded-2xl p-4 border border-white shadow-sm`}>
            <p className={`text-2xl font-extrabold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-200">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por nome ou e-mail..."
              className="w-full pl-9 pr-4 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Aluno', 'Plano', 'Status', 'Cursos', 'Último Acesso', 'Ações'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={s.avatar} alt={s.name} className="w-8 h-8 rounded-full flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-700 text-xs truncate">{s.name}</p>
                        <p className="text-slate-400 text-xs truncate">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${planColors[s.plan]}`}>{s.plan}</span></td>
                  <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[s.status]}`}>{s.status}</span></td>
                  <td className="px-4 py-3 text-xs text-slate-600">{s.completedCourses}/{s.enrolledCourses}</td>
                  <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{new Date(s.lastAccess).toLocaleDateString('pt-BR')}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleView(s)} className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-indigo-100 flex items-center justify-center transition-colors"><Eye size={12} className="text-slate-500" /></button>
                      <button onClick={() => handleEdit(s)} className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-amber-100 flex items-center justify-center transition-colors"><Edit size={12} className="text-slate-500" /></button>
                      <button onClick={() => handleDelete(s)} className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-red-100 flex items-center justify-center transition-colors"><Trash2 size={12} className="text-slate-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <UserModal isOpen={showUserModal} onClose={() => { setShowUserModal(false); setSelectedUser(null); }} user={selectedUser} />
      <ViewModal isOpen={showViewModal} onClose={() => { setShowViewModal(false); setSelectedUser(null); }} data={selectedUser} type="user" />
      <DeleteModal isOpen={showDeleteModal} onClose={() => { setShowDeleteModal(false); setSelectedUser(null); }} onConfirm={confirmDelete} itemName={selectedUser?.name || ''} itemType="o usuário" />
    </div>
  )
}

// ── Courses Page ───────────────────────────────────────────────
export function AdminCoursesPage() {
  const [search, setSearch] = useState('')
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<any>(null)
  
  const filtered = mockAdminCourses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.instructor.toLowerCase().includes(search.toLowerCase())
  )

  const handleView = (course: any) => {
    setSelectedCourse(course)
    setShowViewModal(true)
  }

  const handleEdit = (course: any) => {
    setSelectedCourse(course)
    setShowCourseModal(true)
  }

  const handleDelete = (course: any) => {
    setSelectedCourse(course)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    console.log('Deletando curso:', selectedCourse)
    setShowDeleteModal(false)
    setSelectedCourse(null)
  }

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-start justify-between gap-3 animate-fade-up">
        <div>
          <h1 className="text-xl font-extrabold text-slate-800">Cursos</h1>
          <p className="text-slate-400 text-sm mt-1">{mockAdminCourses.length} cursos na plataforma</p>
        </div>
        <button onClick={() => { setSelectedCourse(null); setShowCourseModal(true); }} className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-xl"
          style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
          <BookOpen size={13} /> Novo Curso
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-up delay-100">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar cursos..."
              className="w-full pl-9 pr-4 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {['Curso', 'Status', 'Alunos', 'Avaliação', 'Receita', 'Ações'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={c.thumbnail} alt={c.title} className="w-12 h-8 rounded-lg object-cover flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-700 text-xs truncate max-w-[180px]">{c.title}</p>
                        <p className="text-slate-400 text-xs">{c.instructor} · {c.duration}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${courseStatusColors[c.status]}`}>{c.status}</span></td>
                  <td className="px-4 py-3 text-xs text-slate-600">{c.students.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    {c.rating > 0 ? (
                      <div className="flex items-center gap-1">
                        <Star size={11} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs font-semibold text-slate-600">{c.rating}</span>
                      </div>
                    ) : <span className="text-xs text-slate-400">—</span>}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-emerald-600">
                    {c.revenue > 0 ? `R$${(c.revenue / 1000).toFixed(0)}k` : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleView(c)} className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-indigo-100 flex items-center justify-center transition-colors"><Eye size={12} className="text-slate-500" /></button>
                      <button onClick={() => handleEdit(c)} className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-amber-100 flex items-center justify-center transition-colors"><Edit size={12} className="text-slate-500" /></button>
                      <button onClick={() => handleDelete(c)} className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-red-100 flex items-center justify-center transition-colors"><Trash2 size={12} className="text-slate-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CourseModal isOpen={showCourseModal} onClose={() => { setShowCourseModal(false); setSelectedCourse(null); }} course={selectedCourse} />
      <ViewModal isOpen={showViewModal} onClose={() => { setShowViewModal(false); setSelectedCourse(null); }} data={selectedCourse} type="course" />
      <DeleteModal isOpen={showDeleteModal} onClose={() => { setShowDeleteModal(false); setSelectedCourse(null); }} onConfirm={confirmDelete} itemName={selectedCourse?.title || ''} itemType="o curso" />
    </div>
  )
}

// ── Plans Page ─────────────────────────────────────────────────
export function PlansPage() {
  const [showPlanModal, setShowPlanModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<any>(null)

  const handleEdit = (plan: any) => {
    setSelectedPlan(plan)
    setShowPlanModal(true)
  }

  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-start justify-between gap-3 animate-fade-up">
        <div>
          <h1 className="text-xl font-extrabold text-slate-800">Planos & Preços</h1>
          <p className="text-slate-400 text-sm mt-1">Gerencie os planos disponíveis na plataforma</p>
        </div>
        <button onClick={() => { setSelectedPlan(null); setShowPlanModal(true); }} className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-2 rounded-xl"
          style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
          <Package size={13} /> Novo Plano
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-fade-up delay-100">
        {mockPlans.map((plan, i) => (
          <div key={plan.id}
            className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden card-hover animate-fade-up relative ${plan.isPopular ? 'border-indigo-400 shadow-indigo-100' : 'border-slate-100'}`}
            style={{ animationDelay: `${i * 0.1}s` }}>
            {plan.isPopular && (
              <div className="absolute top-0 left-0 right-0 h-1"
                style={{ background: 'linear-gradient(90deg,#6366f1,#a855f7)' }} />
            )}
            <div className="p-5">
              {plan.isPopular && (
                <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full mb-3 inline-block">⭐ Popular</span>
              )}
              <h3 className="font-extrabold text-slate-800 text-lg">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2 mb-4">
                {plan.price === 0 ? (
                  <span className="text-2xl font-extrabold text-slate-800">Grátis</span>
                ) : (
                  <>
                    <span className="text-xs text-slate-400">R$</span>
                    <span className="text-2xl font-extrabold text-slate-800">{plan.price}</span>
                    <span className="text-xs text-slate-400">/mês</span>
                  </>
                )}
              </div>
              <ul className="space-y-2 mb-5">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-xs text-slate-600">
                    <Check size={12} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(plan)} className="flex-1 text-xs font-bold py-2 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-indigo-300 transition-colors">
                  <Edit size={11} className="inline mr-1" />Editar
                </button>
                <button className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${plan.isActive ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                  <Check size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PlanModal isOpen={showPlanModal} onClose={() => { setShowPlanModal(false); setSelectedPlan(null); }} plan={selectedPlan} />
    </div>
  )
}
