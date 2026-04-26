import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, AlertCircle, Sparkles, Star, Zap } from 'lucide-react'
import logo from '../assets/logotipo-kealearning.png'
import { useAuth } from '../contexts/AuthContext'

const floatingItems = [
  { emoji: '📚', top: '12%', left: '8%',   delay: '0s',   size: 'text-3xl' },
  { emoji: '🎯', top: '20%', right: '10%', delay: '0.5s', size: 'text-2xl' },
  { emoji: '💡', top: '65%', left: '6%',   delay: '1s',   size: 'text-2xl' },
  { emoji: '🚀', top: '75%', right: '8%',  delay: '1.5s', size: 'text-3xl' },
  { emoji: '⭐', top: '45%', left: '4%',   delay: '0.8s', size: 'text-xl' },
  { emoji: '🎓', top: '35%', right: '5%',  delay: '0.3s', size: 'text-2xl' },
]

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('aluno@kealearning.com')
  const [password, setPassword] = useState('123456')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login(email, password)
    setLoading(false)
    if (ok) navigate('/dashboard')
    else setError('E-mail ou senha inválidos.')
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 30%, #4c1d95 60%, #1e1b4b 100%)' }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full opacity-20 blur-3xl animate-spin-slow"
          style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 h-56 sm:h-80 rounded-full opacity-15 blur-3xl animate-float"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />
      </div>

      {/* Floating emojis — hidden on small screens */}
      {floatingItems.map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.size} select-none pointer-events-none animate-float opacity-60 hidden sm:block`}
          style={{ top: item.top, left: item.left, right: item.right, animationDelay: item.delay }}
        >
          {item.emoji}
        </div>
      ))}

      <div className="relative w-full max-w-md animate-scale-in">
        {/* Stats fora do card */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 flex-wrap">
          {['500+ Cursos', '10k Alunos', '98% Satisfação'].map(stat => (
            <div key={stat} className="flex items-center gap-1 text-xs text-indigo-300">
              <Star size={10} className="text-yellow-400 fill-yellow-400" />
              {stat}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.97)' }}>
          <div className="h-1.5 w-full" style={{ background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899, #f59e0b)' }} />

          {/* Logo dentro do card */}
          <div className="flex justify-center pt-6 sm:pt-8 pb-2">
            <img
              src={logo}
              alt="KeaLearning"
              className="w-48 sm:w-64 object-contain"
            />
          </div>

          <div className="p-6 sm:p-8 pt-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-800 mb-1">Bem-vindo de volta! 👋</h2>
            <p className="text-slate-400 text-xs sm:text-sm mb-5 sm:mb-6">Entre na sua conta e continue aprendendo</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">E-mail</label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #e0e7ff, #ede9fe)' }}>
                    <Mail size={14} className="text-indigo-500" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-13 pr-4 py-3 sm:py-3.5 border-2 border-slate-100 rounded-xl sm:rounded-2xl text-sm focus:outline-none focus:border-indigo-400 transition-colors bg-slate-50 focus:bg-white"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Senha</label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #e0e7ff, #ede9fe)' }}>
                    <Lock size={14} className="text-indigo-500" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-13 pr-4 py-3 sm:py-3.5 border-2 border-slate-100 rounded-xl sm:rounded-2xl text-sm focus:outline-none focus:border-indigo-400 transition-colors bg-slate-50 focus:bg-white"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 px-4 py-3 rounded-xl sm:rounded-2xl text-sm animate-slide-down">
                  <AlertCircle size={15} />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full text-white font-bold py-3 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all duration-300 text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
              >
                {loading ? (
                  <span className="dot-loader flex items-center justify-center gap-1.5">
                    <span /><span /><span />
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Zap size={16} /> Entrar agora
                  </span>
                )}
              </button>
            </form>

            <div className="mt-4 sm:mt-5 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50">
              <p className="text-xs font-bold text-indigo-600 mb-2 flex items-center gap-1">
                <Sparkles size={11} /> Credenciais de demonstração
              </p>
              <div className="space-y-1.5">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">👨‍🎓 Aluno</p>
                  <p className="text-xs text-slate-500">E-mail: <span className="font-mono text-indigo-600">aluno@kealearning.com</span></p>
                  <p className="text-xs text-slate-500">Senha: <span className="font-mono text-indigo-600">qualquer valor</span></p>
                </div>
                <div className="border-t border-indigo-100 pt-1.5">
                  <p className="text-xs font-semibold text-slate-500 mb-0.5">🛡️ Administrador</p>
                  <p className="text-xs text-slate-500">E-mail: <span className="font-mono text-violet-600">admin@kealearning.com</span></p>
                  <p className="text-xs text-slate-500">Senha: <span className="font-mono text-violet-600">qualquer valor</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
