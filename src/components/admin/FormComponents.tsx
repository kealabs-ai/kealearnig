import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes } from 'react'

interface FieldProps {
  label: string
  hint?: string
  children: ReactNode
}

export function Field({ label, hint, children }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode }

export function Input({ icon, className = '', ...props }: InputProps) {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>
      )}
      <input
        {...props}
        className={`w-full ${icon ? 'pl-9' : 'pl-3'} pr-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors ${className}`}
      />
    </div>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }

export function Select({ children, className = '', ...props }: SelectProps) {
  return (
    <select
      {...props}
      className={`w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors ${className}`}
    >
      {children}
    </select>
  )
}

interface ToggleProps {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}

export function Toggle({ checked, onChange, label, description }: ToggleProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
      <div>
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-300 flex-shrink-0 ${checked ? 'bg-indigo-500' : 'bg-slate-300'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  )
}

interface SectionCardProps {
  title: string
  description?: string
  icon?: ReactNode
  iconBg?: string
  children: ReactNode
  badge?: string
  badgeColor?: string
}

export function SectionCard({ title, description, icon, iconBg, children, badge, badgeColor = 'bg-indigo-100 text-indigo-700' }: SectionCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
        {icon && (
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: iconBg ?? 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
            {badge && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>}
          </div>
          {description && <p className="text-slate-400 text-xs mt-0.5">{description}</p>}
        </div>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  )
}

interface ProviderTabProps {
  providers: { id: string; label: string; logo?: string; description: string }[]
  active: string
  onChange: (id: string) => void
}

export function ProviderTabs({ providers, active, onChange }: ProviderTabProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
      {providers.map(p => (
        <button
          key={p.id}
          type="button"
          onClick={() => onChange(p.id)}
          className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${
            active === p.id
              ? 'border-indigo-400 bg-indigo-50 shadow-sm'
              : 'border-slate-100 bg-slate-50 hover:border-slate-300'
          }`}
        >
          {p.logo && <span className="text-xl mb-1 block">{p.logo}</span>}
          <p className={`text-xs font-bold ${active === p.id ? 'text-indigo-700' : 'text-slate-600'}`}>{p.label}</p>
          <p className="text-xs text-slate-400 mt-0.5 leading-tight">{p.description}</p>
        </button>
      ))}
    </div>
  )
}
