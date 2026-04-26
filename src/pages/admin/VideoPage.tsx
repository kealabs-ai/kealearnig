import { Video, Shield, Subtitles, Play } from 'lucide-react'
import { usePlatform } from '../../contexts/admin/PlatformContext'
import { Field, Input, Toggle, SectionCard, ProviderTabs } from '../../components/admin/FormComponents'
import type { VideoProvider } from '../../types'

const videoProviders = [
  { id: 'pandavideo',   logo: '🐼', label: 'Panda Video',   description: 'Player seguro com DRM' },
  { id: 'bunny_stream', logo: '🐰', label: 'Bunny Stream',  description: 'Streaming via Bunny.net' },
  { id: 'vimeo',        logo: '🎬', label: 'Vimeo',         description: 'Hospedagem profissional' },
  { id: 'youtube',      logo: '▶️', label: 'YouTube',       description: 'Gratuito, sem DRM' },
]

const qualities = ['360p', '480p', '720p', '1080p', 'auto']

export function VideoPage() {
  const { config, updateConfig } = usePlatform()
  const video = config.video

  const set = (key: keyof typeof video, value: unknown) =>
    updateConfig('video', { ...video, [key]: value })

  const setPanda = (key: keyof typeof video.pandavideo, value: unknown) =>
    updateConfig('video', { ...video, pandavideo: { ...video.pandavideo, [key]: value } })

  const setBunny = (key: keyof typeof video.bunnyStream, value: unknown) =>
    updateConfig('video', { ...video, bunnyStream: { ...video.bunnyStream, [key]: value } })

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="animate-fade-up">
        <h1 className="text-xl font-extrabold text-slate-800">Configuração de Vídeo</h1>
        <p className="text-slate-400 text-sm mt-1">Escolha o provedor e configure o player de vídeo dos cursos</p>
      </div>

      {/* Provider */}
      <SectionCard title="Provedor de Vídeo" description="Plataforma de hospedagem e streaming"
        icon={<Video size={16} className="text-white" />} iconBg="linear-gradient(135deg,#f59e0b,#ef4444)">
        <ProviderTabs
          providers={videoProviders}
          active={video.provider}
          onChange={v => set('provider', v as VideoProvider)}
        />
      </SectionCard>

      {/* Panda Video */}
      {video.provider === 'pandavideo' && (
        <SectionCard title="Panda Video" description="Configurações da conta e player"
          icon={<span className="text-base">🐼</span>} iconBg="linear-gradient(135deg,#10b981,#059669)"
          badge="Recomendado" badgeColor="bg-emerald-100 text-emerald-700">

          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700 space-y-1">
            <p className="font-bold">Como configurar o Panda Video:</p>
            <p>1. Acesse <span className="font-mono bg-emerald-100 px-1 rounded">app.pandavideo.com.br</span> → Configurações → API</p>
            <p>2. Gere uma <strong>API Key</strong> e copie o <strong>Library ID</strong> da sua biblioteca</p>
            <p>3. Configure o domínio autorizado para embed</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="API Key" hint="Chave de acesso à API do Panda Video">
              <Input type="password" value={video.pandavideo.apiKey}
                onChange={e => setPanda('apiKey', e.target.value)}
                placeholder="panda_••••••••••••••••••••••••" />
            </Field>
            <Field label="Library ID" hint="ID da biblioteca de vídeos">
              <Input value={video.pandavideo.libraryId}
                onChange={e => setPanda('libraryId', e.target.value)}
                placeholder="lib_xxxxxxxxxxxxxxxx" />
            </Field>
            <Field label="Cor do Player" hint="Cor principal dos controles do player">
              <div className="flex items-center gap-2">
                <input type="color" value={video.pandavideo.playerColor}
                  onChange={e => setPanda('playerColor', e.target.value)}
                  className="w-10 h-10 rounded-xl border-2 border-slate-100 cursor-pointer p-0.5" />
                <Input value={video.pandavideo.playerColor}
                  onChange={e => setPanda('playerColor', e.target.value)}
                  className="font-mono text-xs" />
              </div>
            </Field>
            <Field label="Qualidade Padrão">
              <select value={video.pandavideo.defaultQuality}
                onChange={e => setPanda('defaultQuality', e.target.value)}
                className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50">
                {qualities.map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <Toggle checked={video.pandavideo.enableDrm} onChange={v => setPanda('enableDrm', v)}
              label="Proteção DRM" description="Criptografia de conteúdo (Widevine/FairPlay)" />
            <Toggle checked={video.pandavideo.enableSubtitles} onChange={v => setPanda('enableSubtitles', v)}
              label="Legendas" description="Habilita upload de legendas .srt/.vtt" />
            <Toggle checked={video.pandavideo.allowDownload} onChange={v => setPanda('allowDownload', v)}
              label="Permitir Download" description="Alunos podem baixar os vídeos" />
            <Toggle checked={video.pandavideo.enableWatermark} onChange={v => setPanda('enableWatermark', v)}
              label="Marca d'água" description="Exibe texto sobre o vídeo" />
          </div>

          {video.pandavideo.enableWatermark && (
            <Field label="Texto da Marca d'água" hint="Use {nome} e {email} para dados dinâmicos do aluno">
              <Input value={video.pandavideo.watermarkText}
                onChange={e => setPanda('watermarkText', e.target.value)}
                placeholder="{nome} · {email}" />
            </Field>
          )}
        </SectionCard>
      )}

      {/* Bunny Stream */}
      {video.provider === 'bunny_stream' && (
        <SectionCard title="Bunny Stream" description="Streaming de vídeo via Bunny.net"
          icon={<span className="text-base">🐰</span>} iconBg="linear-gradient(135deg,#f97316,#ef4444)"
          badge="Alta Performance" badgeColor="bg-orange-100 text-orange-700">

          <div className="p-3 bg-orange-50 border border-orange-200 rounded-xl text-xs text-orange-700 space-y-1">
            <p className="font-bold">Como configurar o Bunny Stream:</p>
            <p>1. Acesse <span className="font-mono bg-orange-100 px-1 rounded">bunny.net</span> → Stream → Criar Video Library</p>
            <p>2. Copie o <strong>Library ID</strong> e a <strong>API Key</strong></p>
            <p>3. Configure o CDN Hostname da sua biblioteca</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Library ID">
              <Input value={video.bunnyStream.libraryId}
                onChange={e => setBunny('libraryId', e.target.value)}
                placeholder="123456" />
            </Field>
            <Field label="API Key">
              <Input type="password" value={video.bunnyStream.apiKey}
                onChange={e => setBunny('apiKey', e.target.value)}
                placeholder="••••••••••••••••••••••••••••••••" />
            </Field>
            <Field label="CDN Hostname" hint="Ex: vz-xxxxxxxx.b-cdn.net">
              <Input value={video.bunnyStream.cdnHostname}
                onChange={e => setBunny('cdnHostname', e.target.value)}
                placeholder="vz-xxxxxxxx.b-cdn.net" />
            </Field>
            <Field label="Cor do Player">
              <div className="flex items-center gap-2">
                <input type="color" value={video.bunnyStream.playerColor}
                  onChange={e => setBunny('playerColor', e.target.value)}
                  className="w-10 h-10 rounded-xl border-2 border-slate-100 cursor-pointer p-0.5" />
                <Input value={video.bunnyStream.playerColor}
                  onChange={e => setBunny('playerColor', e.target.value)}
                  className="font-mono text-xs" />
              </div>
            </Field>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <Toggle checked={video.bunnyStream.enableDrm} onChange={v => setBunny('enableDrm', v)}
              label="DRM" description="Proteção de conteúdo" />
            <Toggle checked={video.bunnyStream.enableSubtitles} onChange={v => setBunny('enableSubtitles', v)}
              label="Legendas" description="Suporte a .srt/.vtt" />
            <Toggle checked={video.bunnyStream.allowDownload} onChange={v => setBunny('allowDownload', v)}
              label="Download" description="Permite baixar vídeos" />
          </div>
        </SectionCard>
      )}

      {/* Player behavior */}
      <SectionCard title="Comportamento do Player" description="Configurações globais de reprodução"
        icon={<Play size={16} className="text-white" />} iconBg="linear-gradient(135deg,#8b5cf6,#6366f1)">
        <div className="grid sm:grid-cols-2 gap-3">
          <Toggle checked={video.enableAutoplay} onChange={v => set('enableAutoplay', v)}
            label="Autoplay" description="Inicia o vídeo automaticamente" />
          <Toggle checked={video.enablePictureInPicture} onChange={v => set('enablePictureInPicture', v)}
            label="Picture in Picture" description="Permite janela flutuante" />
          <Toggle checked={video.resumePlayback} onChange={v => set('resumePlayback', v)}
            label="Retomar Reprodução" description="Continua de onde parou" />
          <Toggle checked={video.trackProgress} onChange={v => set('trackProgress', v)}
            label="Rastrear Progresso" description="Registra % assistida por aula" />
        </div>
      </SectionCard>
    </div>
  )
}
