import { Cloud, Zap, HardDrive, Globe } from 'lucide-react'
import { usePlatform } from '../../contexts/admin/PlatformContext'
import { Field, Input, Toggle, SectionCard, ProviderTabs } from '../../components/admin/FormComponents'
import type { CdnProvider } from '../../types'

const cdnProviders = [
  { id: 'bunny',      logo: '🐰', label: 'Bunny.net',   description: 'CDN global de alta performance' },
  { id: 'cloudflare', logo: '🌐', label: 'Cloudflare',  description: 'CDN + proteção DDoS' },
  { id: 'custom',     logo: '⚙️', label: 'Personalizado', description: 'Seu próprio servidor de origem' },
  { id: 'none',       logo: '🚫', label: 'Desativado',  description: 'Sem CDN (não recomendado)' },
]

const bunnyRegions = [
  { value: 'BR', label: '🇧🇷 São Paulo (BR)' },
  { value: 'NY', label: '🇺🇸 New York (NY)' },
  { value: 'LA', label: '🇺🇸 Los Angeles (LA)' },
  { value: 'DE', label: '🇩🇪 Frankfurt (DE)' },
  { value: 'SG', label: '🇸🇬 Singapura (SG)' },
  { value: 'SYD', label: '🇦🇺 Sydney (SYD)' },
]

export function CdnPage() {
  const { config, updateConfig } = usePlatform()
  const cdn = config.cdn

  const set = (key: keyof typeof cdn, value: unknown) =>
    updateConfig('cdn', { ...cdn, [key]: value })

  const setBunny = (key: keyof typeof cdn.bunny, value: unknown) =>
    updateConfig('cdn', { ...cdn, bunny: { ...cdn.bunny, [key]: value } })

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="animate-fade-up">
        <h1 className="text-xl font-extrabold text-slate-800">CDN & Arquivos</h1>
        <p className="text-slate-400 text-sm mt-1">Configure a entrega de conteúdo estático e arquivos de cursos</p>
      </div>

      {/* Status banner */}
      <div className={`rounded-2xl p-4 flex items-center gap-3 animate-fade-up delay-100 ${cdn.enableCdn ? 'bg-emerald-50 border border-emerald-200' : 'bg-amber-50 border border-amber-200'}`}>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${cdn.enableCdn ? 'bg-emerald-500' : 'bg-amber-500'}`}>
          <Cloud size={18} className="text-white" />
        </div>
        <div>
          <p className={`font-bold text-sm ${cdn.enableCdn ? 'text-emerald-800' : 'text-amber-800'}`}>
            CDN {cdn.enableCdn ? 'Ativo' : 'Inativo'}
          </p>
          <p className={`text-xs ${cdn.enableCdn ? 'text-emerald-600' : 'text-amber-600'}`}>
            {cdn.enableCdn ? `Provedor: ${cdn.provider} · Região principal: ${cdn.bunny.storageRegion}` : 'Ative o CDN para melhor performance'}
          </p>
        </div>
        <div className="ml-auto">
          <Toggle checked={cdn.enableCdn} onChange={v => set('enableCdn', v)} label="" />
        </div>
      </div>

      {/* Provider selection */}
      <SectionCard title="Provedor de CDN" description="Escolha o serviço de entrega de conteúdo"
        icon={<Globe size={16} className="text-white" />} iconBg="linear-gradient(135deg,#06b6d4,#3b82f6)">
        <ProviderTabs
          providers={cdnProviders}
          active={cdn.provider}
          onChange={v => set('provider', v as CdnProvider)}
        />
      </SectionCard>

      {/* Bunny.net config */}
      {cdn.provider === 'bunny' && (
        <SectionCard title="Configuração Bunny.net" description="Credenciais e zona de armazenamento"
          icon={<span className="text-base">🐰</span>} iconBg="linear-gradient(135deg,#f97316,#ef4444)"
          badge="Recomendado" badgeColor="bg-orange-100 text-orange-700">

          <div className="p-3 bg-orange-50 border border-orange-200 rounded-xl text-xs text-orange-700 space-y-1">
            <p className="font-bold">Como obter suas credenciais:</p>
            <p>1. Acesse <span className="font-mono bg-orange-100 px-1 rounded">bunny.net</span> → Storage → Criar Storage Zone</p>
            <p>2. Copie o <strong>Storage Zone Name</strong> e a <strong>API Key</strong> (FTP Password)</p>
            <p>3. Em Pull Zones, copie a URL do hostname</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Storage Zone Name" hint="Nome da zona criada no painel Bunny">
              <Input value={cdn.bunny.storageZoneName} onChange={e => setBunny('storageZoneName', e.target.value)}
                placeholder="minha-plataforma-storage" />
            </Field>
            <Field label="API Key (FTP Password)" hint="Encontrada em Storage Zone → FTP & API Access">
              <Input type="password" value={cdn.bunny.apiKey} onChange={e => setBunny('apiKey', e.target.value)}
                placeholder="••••••••••••••••••••••••••••••••" />
            </Field>
            <Field label="Pull Zone URL" hint="URL pública do seu Pull Zone">
              <Input value={cdn.bunny.pullZoneUrl} onChange={e => setBunny('pullZoneUrl', e.target.value)}
                placeholder="https://minha-zona.b-cdn.net" icon={<Globe size={13} />} />
            </Field>
            <Field label="Região de Armazenamento" hint="Escolha a região mais próxima dos seus alunos">
              <select value={cdn.bunny.storageRegion}
                onChange={e => setBunny('storageRegion', e.target.value)}
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50">
                {bunnyRegions.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Expiração do Cache (dias)" hint="Tempo que os arquivos ficam em cache no CDN">
            <Input type="number" value={cdn.bunny.cacheExpiry} min={1} max={365}
              onChange={e => setBunny('cacheExpiry', Number(e.target.value))} />
          </Field>

          <div className="grid sm:grid-cols-3 gap-3">
            <Toggle checked={cdn.bunny.enableOptimization} onChange={v => setBunny('enableOptimization', v)}
              label="Otimização de Imagens" description="Redimensiona automaticamente" />
            <Toggle checked={cdn.bunny.enableWebp} onChange={v => setBunny('enableWebp', v)}
              label="Converter para WebP" description="Reduz tamanho das imagens" />
            <Toggle checked={cdn.bunny.enableGzip} onChange={v => setBunny('enableGzip', v)}
              label="Compressão Gzip" description="Comprime arquivos de texto" />
          </div>
        </SectionCard>
      )}

      {/* Custom origin */}
      {cdn.provider === 'custom' && (
        <SectionCard title="Origem Personalizada" description="URL do seu servidor de arquivos"
          icon={<HardDrive size={16} className="text-white" />} iconBg="linear-gradient(135deg,#6366f1,#8b5cf6)">
          <Field label="URL de Origem" hint="Endpoint base onde seus arquivos estão hospedados">
            <Input value={cdn.customOriginUrl} onChange={e => set('customOriginUrl', e.target.value)}
              placeholder="https://files.seudominio.com" icon={<Globe size={13} />} />
          </Field>
        </SectionCard>
      )}

      {/* Upload limits */}
      <SectionCard title="Limites & Permissões" description="Controle de uploads e tipos de arquivo"
        icon={<Zap size={16} className="text-white" />} iconBg="linear-gradient(135deg,#f59e0b,#f97316)">
        <Field label="Tamanho Máximo de Arquivo (MB)" hint="Limite por arquivo enviado pelos instrutores">
          <Input type="number" value={cdn.maxFileSizeMb} min={1} max={5000}
            onChange={e => set('maxFileSizeMb', Number(e.target.value))} />
        </Field>
        <Field label="Extensões Permitidas" hint="Separadas por vírgula">
          <Input value={cdn.allowedExtensions.join(', ')}
            onChange={e => set('allowedExtensions', e.target.value.split(',').map(s => s.trim()))}
            placeholder="mp4, pdf, jpg, png, webp, zip" />
        </Field>
      </SectionCard>
    </div>
  )
}
