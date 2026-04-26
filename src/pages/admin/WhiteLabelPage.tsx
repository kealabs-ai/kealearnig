import { Palette, Globe, Type, Eye, GraduationCap } from 'lucide-react'
import { usePlatform } from '../../contexts/admin/PlatformContext'
import { Field, Input, Toggle, SectionCard } from '../../components/admin/FormComponents'

const fonts = ['Inter', 'Poppins', 'Roboto', 'Nunito', 'Montserrat', 'Lato']
const radii = ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full']

export function WhiteLabelPage() {
  const { config, updateConfig } = usePlatform()
  const wl = config.whiteLabel

  const set = (key: keyof typeof wl, value: unknown) =>
    updateConfig('whiteLabel', { ...wl, [key]: value })

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="animate-fade-up">
        <h1 className="text-xl font-extrabold text-slate-800">White Label</h1>
        <p className="text-slate-400 text-sm mt-1">Personalize a identidade visual completa da plataforma</p>
      </div>

      {/* Live preview */}
      <div className="animate-fade-up delay-100 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
        <div className="bg-slate-700 px-4 py-2 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-slate-600 rounded-md px-3 py-1 text-xs text-slate-300 flex items-center gap-1">
            <Globe size={10} />
            {wl.customDomain || 'seudominio.com.br'}
          </div>
          <Eye size={14} className="text-slate-400" />
        </div>
        <div className="p-6 flex items-center gap-4" style={{ background: wl.loginBgGradient }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
            style={{ background: `linear-gradient(135deg, ${wl.primaryColor}, ${wl.secondaryColor})` }}>
            <GraduationCap size={24} className="text-white" />
          </div>
          <div>
            <p className="font-extrabold text-white text-lg" style={{ fontFamily: wl.fontFamily }}>{wl.platformName}</p>
            <p className="text-white/70 text-sm">{wl.platformSlogan}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <div className="w-6 h-6 rounded-full border-2 border-white/30" style={{ background: wl.primaryColor }} />
            <div className="w-6 h-6 rounded-full border-2 border-white/30" style={{ background: wl.secondaryColor }} />
            <div className="w-6 h-6 rounded-full border-2 border-white/30" style={{ background: wl.accentColor }} />
          </div>
        </div>
      </div>

      {/* Identity */}
      <SectionCard title="Identidade da Marca" description="Nome, slogan e informações básicas"
        icon={<Palette size={16} className="text-white" />} iconBg="linear-gradient(135deg,#ec4899,#f43f5e)">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nome da Plataforma">
            <Input value={wl.platformName} onChange={e => set('platformName', e.target.value)} placeholder="KeaLearning" />
          </Field>
          <Field label="Slogan">
            <Input value={wl.platformSlogan} onChange={e => set('platformSlogan', e.target.value)} placeholder="Aprenda. Evolua. Conquiste." />
          </Field>
          <Field label="E-mail de Suporte">
            <Input type="email" value={wl.supportEmail} onChange={e => set('supportEmail', e.target.value)} placeholder="suporte@seudominio.com" />
          </Field>
          <Field label="Telefone de Suporte">
            <Input value={wl.supportPhone} onChange={e => set('supportPhone', e.target.value)} placeholder="+55 11 99999-9999" />
          </Field>
        </div>
        <Field label="Texto do Rodapé">
          <Input value={wl.footerText} onChange={e => set('footerText', e.target.value)} />
        </Field>
        <Toggle checked={wl.showPoweredBy} onChange={v => set('showPoweredBy', v)}
          label="Exibir 'Powered by KeaLearning'" description="Mostra o crédito da plataforma no rodapé" />
      </SectionCard>

      {/* Colors */}
      <SectionCard title="Cores & Tipografia" description="Paleta de cores e fonte da plataforma"
        icon={<Palette size={16} className="text-white" />} iconBg="linear-gradient(135deg,#8b5cf6,#6366f1)">
        <div className="grid grid-cols-3 gap-4">
          {[
            { key: 'primaryColor',   label: 'Cor Primária' },
            { key: 'secondaryColor', label: 'Cor Secundária' },
            { key: 'accentColor',    label: 'Cor de Destaque' },
          ].map(({ key, label }) => (
            <Field key={key} label={label}>
              <div className="flex items-center gap-2">
                <input type="color" value={wl[key as keyof typeof wl] as string}
                  onChange={e => set(key as keyof typeof wl, e.target.value)}
                  className="w-10 h-10 rounded-xl border-2 border-slate-100 cursor-pointer p-0.5" />
                <Input value={wl[key as keyof typeof wl] as string}
                  onChange={e => set(key as keyof typeof wl, e.target.value)}
                  className="font-mono text-xs" />
              </div>
            </Field>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Fonte Principal">
            <select value={wl.fontFamily} onChange={e => set('fontFamily', e.target.value)}
              className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50">
              {fonts.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </Field>
          <Field label="Arredondamento dos Cantos">
            <select value={wl.borderRadius} onChange={e => set('borderRadius', e.target.value)}
              className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50">
              {radii.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Gradiente do Fundo do Login" hint="Aceita qualquer valor CSS válido de gradient">
          <Input value={wl.loginBgGradient} onChange={e => set('loginBgGradient', e.target.value)}
            className="font-mono text-xs" />
        </Field>
      </SectionCard>

      {/* Domain */}
      <SectionCard title="Domínio Personalizado" description="Configure seu próprio domínio"
        icon={<Globe size={16} className="text-white" />} iconBg="linear-gradient(135deg,#06b6d4,#3b82f6)"
        badge="Pro+" badgeColor="bg-violet-100 text-violet-700">
        <Field label="Domínio" hint="Ex: aprender.suaempresa.com.br — aponte um CNAME para app.kealearning.com">
          <Input value={wl.customDomain} onChange={e => set('customDomain', e.target.value)}
            placeholder="aprender.suaempresa.com.br" icon={<Globe size={14} />} />
        </Field>
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
          <p className="font-bold mb-1">Como configurar:</p>
          <p>1. Acesse o painel DNS do seu domínio</p>
          <p>2. Crie um registro CNAME: <span className="font-mono bg-blue-100 px-1 rounded">aprender → app.kealearning.com</span></p>
          <p>3. Aguarde a propagação (até 48h) e ative o SSL aqui</p>
        </div>
      </SectionCard>

      {/* SEO */}
      <SectionCard title="SEO & Meta Tags" description="Otimização para mecanismos de busca"
        icon={<Type size={16} className="text-white" />} iconBg="linear-gradient(135deg,#10b981,#14b8a6)">
        <Field label="Meta Title">
          <Input value={wl.metaTitle} onChange={e => set('metaTitle', e.target.value)}
            placeholder="Plataforma de Ensino — Sua Empresa" />
        </Field>
        <Field label="Meta Description">
          <textarea value={wl.metaDescription} onChange={e => set('metaDescription', e.target.value)}
            rows={3} placeholder="Descrição da plataforma para mecanismos de busca..."
            className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50 focus:bg-white transition-colors resize-none" />
        </Field>
      </SectionCard>
    </div>
  )
}
