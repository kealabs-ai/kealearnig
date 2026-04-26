import { Award, Download, Calendar, User, Hash, Star, Shield } from 'lucide-react'
import { mockCertificates } from '../data/mock'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../contexts/ProgressContext'
import { useCertificatePdf } from '../hooks/useCertificatePdf'

const gradients = [
  'from-violet-600 via-indigo-600 to-blue-600',
  'from-emerald-500 via-teal-500 to-cyan-600',
  'from-pink-500 via-rose-500 to-orange-500',
  'from-amber-500 via-orange-500 to-red-500',
]

export function CertificatesPage() {
  const { user } = useAuth()
  const { courses } = useProgress()
  const { download } = useCertificatePdf()

  // Certificados dos cursos concluídos em tempo real + mock
  const liveCerts = courses
    .filter(c => c.status === 'completed' && !mockCertificates.find(mc => mc.courseId === c.id))
    .map((c, i) => ({
      id: `live-cert-${c.id}`,
      courseId: c.id,
      courseTitle: c.title,
      issuedAt: c.completedAt ?? new Date().toISOString().split('T')[0],
      instructor: c.instructor,
      credentialId: `KEA-${new Date().getFullYear()}-${String(i + 10).padStart(3, '0')}-${c.category.toUpperCase().slice(0, 4)}`,
    }))

  const allCerts = [...liveCerts, ...mockCertificates]

  return (
    <div className="p-4 sm:p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center gap-3 mb-5 sm:mb-7 animate-fade-up">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
          <Award size={17} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800">Meus Certificados</h1>
          <p className="text-slate-400 text-xs sm:text-sm">{allCerts.length} certificados conquistados 🏆</p>
        </div>
      </div>

      {/* Achievement banner */}
      {allCerts.length > 0 && (
        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-5 mb-5 sm:mb-7 flex items-center gap-3 sm:gap-4 animate-fade-up delay-100"
          style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a, #fef3c7)' }}>
          <div className="text-3xl sm:text-4xl animate-float flex-shrink-0">🏆</div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-amber-800 text-sm sm:text-base">Parabéns pela sua dedicação!</p>
            <p className="text-amber-700 text-xs sm:text-sm">Você conquistou {allCerts.length} certificado{allCerts.length > 1 ? 's' : ''}. Continue assim!</p>
          </div>
          <div className="hidden sm:flex gap-1 flex-shrink-0">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-amber-400 fill-amber-400 animate-float" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      )}

      {allCerts.length === 0 ? (
        <div className="text-center py-16 sm:py-20 animate-scale-in">
          <div className="text-5xl sm:text-6xl mb-4 animate-float">🎓</div>
          <p className="font-bold text-slate-600 text-base sm:text-lg">Nenhum certificado ainda</p>
          <p className="text-slate-400 text-sm mt-1">Conclua um curso para ganhar seu primeiro certificado!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {allCerts.map((cert, i) => (
            <div key={cert.id}
              className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg card-hover border border-slate-100 animate-fade-up"
              style={{ animationDelay: `${i * 0.15}s` }}>

              {/* Header colorido */}
              <div className={`relative bg-gradient-to-br ${gradients[i % gradients.length]} p-5 sm:p-6 text-white overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
                  style={{ background: 'radial-gradient(circle, white, transparent)', transform: 'translate(30%, -30%)' }} />
                <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10"
                  style={{ background: 'radial-gradient(circle, white, transparent)', transform: 'translate(-30%, 30%)' }} />
                <div className="absolute top-3 right-3 flex gap-1">
                  {[...Array(3)].map((_, j) => (
                    <Star key={j} size={10} className="text-white/60 fill-white/60" />
                  ))}
                </div>
                <div className="relative flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <div className="w-6 h-6 sm:w-7 sm:h-7 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                        <Award size={13} />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold opacity-90">Certificado de Conclusão</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold leading-snug">{cert.courseTitle}</h3>
                  </div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Award size={24} />
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3 sm:mb-4 p-3 rounded-xl sm:rounded-2xl bg-slate-50">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center flex-shrink-0">
                    <User size={13} className="text-indigo-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Certificado concedido a</p>
                    <p className="font-bold text-slate-800 text-sm truncate">{user?.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl sm:rounded-2xl p-2.5 sm:p-3">
                    <User size={12} className="text-slate-400 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Instrutor</p>
                      <p className="font-semibold text-slate-700 text-xs truncate">{cert.instructor}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl sm:rounded-2xl p-2.5 sm:p-3">
                    <Calendar size={12} className="text-slate-400 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-slate-400">Emitido em</p>
                      <p className="font-semibold text-slate-700 text-xs">
                        {new Date(cert.issuedAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-xl sm:rounded-2xl px-3 py-2 sm:py-2.5 mb-3 sm:mb-4 overflow-hidden">
                  <Shield size={12} className="text-indigo-400 flex-shrink-0" />
                  <Hash size={10} className="text-indigo-300 flex-shrink-0" />
                  <span className="text-xs font-mono text-indigo-600 font-semibold truncate">{cert.credentialId}</span>
                  <span className="ml-auto text-xs text-emerald-600 font-semibold flex items-center gap-1 flex-shrink-0">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Verificado
                  </span>
                </div>

                <button
                  onClick={() => download(cert, user?.name ?? 'Aluno')}
                  className="w-full flex items-center justify-center gap-2 text-white text-sm font-bold py-3 rounded-xl sm:rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
                  <Download size={15} />
                  Baixar Certificado PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
