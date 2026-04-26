import { Mail, CreditCard, Shield, Lock, AlertTriangle } from 'lucide-react'
import { usePlatform } from '../../contexts/admin/PlatformContext'
import { Field, Input, Toggle, SectionCard, ProviderTabs } from '../../components/admin/FormComponents'
import type { EmailProvider } from '../../types'

const emailProviders = [
  { id: 'smtp',      logo: '📧', label: 'SMTP',       description: 'Servidor próprio' },
  { id: 'sendgrid',  logo: '📨', label: 'SendGrid',   description: 'API transacional' },
  { id: 'mailgun',   logo: '📬', label: 'Mailgun',    description: 'API de e-mail' },
  { id: 'ses',       logo: '☁️', label: 'Amazon SES', description: 'AWS e-mail service' },
]

export function EmailPage() {
  const { config, updateConfig } = usePlatform()
  const email = config.email

  const set = (key: keyof typeof email, value: unknown) =>
    updateConfig('email', { ...email, [key]: value })

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="animate-fade-up">
        <h1 className="text-xl font-extrabold text-slate-800">Configuração de E-mail</h1>
        <p className="text-slate-400 text-sm mt-1">Configure o envio de e-mails transacionais da plataforma</p>
      </div>

      <SectionCard title="Provedor de E-mail" description="Serviço de envio de mensagens"
        icon={<Mail size={16} className="text-white" />} iconBg="linear-gradient(135deg,#10b981,#14b8a6)">
        <ProviderTabs providers={emailProviders} active={email.provider}
          onChange={v => set('provider', v as EmailProvider)} />
      </SectionCard>

      <SectionCard title="Remetente" description="Nome e endereço de origem dos e-mails"
        icon={<Mail size={16} className="text-white" />} iconBg="linear-gradient(135deg,#6366f1,#8b5cf6)">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nome do Remetente">
            <Input value={email.fromName} onChange={e => set('fromName', e.target.value)} placeholder="Sua Plataforma" />
          </Field>
          <Field label="E-mail do Remetente">
            <Input type="email" value={email.fromEmail} onChange={e => set('fromEmail', e.target.value)} placeholder="noreply@seudominio.com" />
          </Field>
        </div>
      </SectionCard>

      {email.provider === 'smtp' && (
        <SectionCard title="Configuração SMTP" description="Credenciais do servidor de e-mail"
          icon={<Mail size={16} className="text-white" />} iconBg="linear-gradient(135deg,#f59e0b,#f97316)">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Host SMTP">
              <Input value={email.smtpHost} onChange={e => set('smtpHost', e.target.value)} placeholder="smtp.seudominio.com" />
            </Field>
            <Field label="Porta">
              <Input type="number" value={email.smtpPort} onChange={e => set('smtpPort', Number(e.target.value))} placeholder="587" />
            </Field>
            <Field label="Usuário">
              <Input value={email.smtpUser} onChange={e => set('smtpUser', e.target.value)} placeholder="usuario@seudominio.com" />
            </Field>
            <Field label="Senha">
              <Input type="password" value={email.smtpPassword} onChange={e => set('smtpPassword', e.target.value)} placeholder="••••••••" />
            </Field>
          </div>
        </SectionCard>
      )}

      {email.provider !== 'smtp' && (
        <SectionCard title="API Key" description="Chave de acesso à API do provedor"
          icon={<Lock size={16} className="text-white" />} iconBg="linear-gradient(135deg,#ef4444,#dc2626)">
          <Field label="API Key">
            <Input type="password" value={email.apiKey} onChange={e => set('apiKey', e.target.value)} placeholder="••••••••••••••••••••••••" />
          </Field>
        </SectionCard>
      )}

      <SectionCard title="E-mails Automáticos" description="Notificações enviadas aos alunos"
        icon={<Mail size={16} className="text-white" />} iconBg="linear-gradient(135deg,#06b6d4,#3b82f6)">
        <Toggle checked={email.enableWelcomeEmail} onChange={v => set('enableWelcomeEmail', v)}
          label="E-mail de Boas-vindas" description="Enviado ao criar conta" />
        <Toggle checked={email.enableCertificateEmail} onChange={v => set('enableCertificateEmail', v)}
          label="E-mail de Certificado" description="Enviado ao concluir um curso" />
        <Toggle checked={email.enableProgressEmail} onChange={v => set('enableProgressEmail', v)}
          label="E-mail de Progresso Semanal" description="Resumo semanal de atividades" />
      </SectionCard>
    </div>
  )
}

// ── Payment Page ───────────────────────────────────────────────
const ALL_WEBHOOK_EVENTS = [
  { id: 'PAYMENT_RECEIVED',     label: 'Pagamento recebido' },
  { id: 'PAYMENT_CONFIRMED',    label: 'Pagamento confirmado' },
  { id: 'PAYMENT_OVERDUE',      label: 'Pagamento vencido' },
  { id: 'PAYMENT_DELETED',      label: 'Pagamento removido' },
  { id: 'PAYMENT_REFUNDED',     label: 'Pagamento estornado' },
  { id: 'PAYMENT_CHARGEBACK',   label: 'Chargeback' },
  { id: 'SUBSCRIPTION_CREATED', label: 'Assinatura criada' },
  { id: 'SUBSCRIPTION_UPDATED', label: 'Assinatura atualizada' },
  { id: 'SUBSCRIPTION_DELETED', label: 'Assinatura cancelada' },
] as const

const SUBSCRIPTION_CYCLES = [
  { value: 'WEEKLY',       label: 'Semanal' },
  { value: 'BIWEEKLY',     label: 'Quinzenal' },
  { value: 'MONTHLY',      label: 'Mensal' },
  { value: 'QUARTERLY',    label: 'Trimestral' },
  { value: 'SEMIANNUALLY', label: 'Semestral' },
  { value: 'YEARLY',       label: 'Anual' },
]

export function PaymentPage() {
  const { config, updateConfig } = usePlatform()
  const payment = config.payment
  const asaas = payment.asaas

  const set = (key: keyof typeof payment, value: unknown) =>
    updateConfig('payment', { ...payment, [key]: value })

  const setAsaas = (key: keyof typeof asaas, value: unknown) =>
    updateConfig('payment', { ...payment, asaas: { ...asaas, [key]: value } })

  const toggleWebhookEvent = (eventId: string) => {
    const current = asaas.webhookEvents as string[]
    const next = current.includes(eventId)
      ? current.filter(e => e !== eventId)
      : [...current, eventId]
    setAsaas('webhookEvents', next)
  }

  const isEventActive = (eventId: string) =>
    (asaas.webhookEvents as string[]).includes(eventId)

  return (
    <div className="space-y-5 max-w-4xl">

      {/* Header */}
      <div className="animate-fade-up">
        <h1 className="text-xl font-extrabold text-slate-800">Pagamentos</h1>
        <p className="text-slate-400 text-sm mt-1">Configure a integração com o Asaas e os métodos de cobrança</p>
      </div>

      {/* Status banner */}
      <div className={`rounded-2xl p-4 flex items-center gap-3 animate-fade-up delay-100 ${
        asaas.enabled
          ? asaas.environment === 'production'
            ? 'bg-emerald-50 border border-emerald-200'
            : 'bg-amber-50 border border-amber-200'
          : 'bg-slate-50 border border-slate-200'
      }`}>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg ${
          asaas.enabled ? (asaas.environment === 'production' ? 'bg-emerald-500' : 'bg-amber-500') : 'bg-slate-400'
        }`}>
          🏦
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-bold text-sm ${
            asaas.enabled
              ? asaas.environment === 'production' ? 'text-emerald-800' : 'text-amber-800'
              : 'text-slate-600'
          }`}>
            Asaas {asaas.enabled ? (asaas.environment === 'production' ? '— Produção ✅' : '— Sandbox 🧪') : '— Desativado'}
          </p>
          <p className={`text-xs mt-0.5 ${
            asaas.enabled
              ? asaas.environment === 'production' ? 'text-emerald-600' : 'text-amber-600'
              : 'text-slate-400'
          }`}>
            {asaas.enabled
              ? asaas.environment === 'sandbox'
                ? 'Modo de testes ativo — cobranças não são reais'
                : 'Integração ativa — cobranças reais sendo processadas'
              : 'Ative o Asaas para começar a receber pagamentos'
            }
          </p>
        </div>
        <Toggle checked={asaas.enabled} onChange={v => setAsaas('enabled', v)} label="" />
      </div>

      {/* Credenciais */}
      <SectionCard
        title="Credenciais da API"
        description="Chaves de acesso à conta Asaas"
        icon={<CreditCard size={16} className="text-white" />}
        iconBg="linear-gradient(135deg,#1a56db,#0e9f6e)"
        badge="Asaas" badgeColor="bg-blue-100 text-blue-700"
      >
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700 space-y-1">
          <p className="font-bold">Como obter suas credenciais:</p>
          <p>1. Acesse <span className="font-mono bg-blue-100 px-1 rounded">app.asaas.com</span> → Configurações → Integrações → API</p>
          <p>2. Copie a <strong>API Key</strong> e o <strong>Wallet ID</strong> da sua conta</p>
          <p>3. Use o ambiente <strong>Sandbox</strong> para testes antes de ir para produção</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Ambiente">
            <select
              value={asaas.environment}
              onChange={e => setAsaas('environment', e.target.value)}
              className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50"
            >
              <option value="sandbox">🧪 Sandbox (testes)</option>
              <option value="production">🚀 Produção</option>
            </select>
          </Field>
          <Field label="Wallet ID" hint="ID da sua carteira Asaas">
            <Input
              value={asaas.walletId}
              onChange={e => setAsaas('walletId', e.target.value)}
              placeholder="wal_xxxxxxxxxxxxxxxx"
            />
          </Field>
        </div>

        <Field label="API Key" hint={asaas.environment === 'sandbox' ? 'Chave de sandbox — prefixo $aact_YTU5YTE...' : 'Chave de produção — prefixo $aact_MzkwODA...' }>
          <Input
            type="password"
            value={asaas.apiKey}
            onChange={e => setAsaas('apiKey', e.target.value)}
            placeholder={asaas.environment === 'sandbox' ? '$aact_YTU5YTE••••••••••••••••••••••••••••' : '$aact_MzkwODA••••••••••••••••••••••••••••'}
          />
        </Field>

        {asaas.environment === 'production' && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2">
            <AlertTriangle size={14} className="text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-700">Você está em <strong>modo produção</strong>. Todas as cobranças geradas serão reais e cobradas dos clientes.</p>
          </div>
        )}
      </SectionCard>

      {/* Métodos de pagamento */}
      <SectionCard
        title="Métodos de Pagamento"
        description="Formas de cobrança disponíveis para os alunos"
        icon={<CreditCard size={16} className="text-white" />}
        iconBg="linear-gradient(135deg,#10b981,#059669)"
      >
        <div className="grid sm:grid-cols-2 gap-3">
          <Toggle
            checked={asaas.enablePix}
            onChange={v => setAsaas('enablePix', v)}
            label="PIX"
            description="Pagamento instantâneo 24/7"
          />
          <Toggle
            checked={asaas.enableBoleto}
            onChange={v => setAsaas('enableBoleto', v)}
            label="Boleto Bancário"
            description="Vencimento configurável"
          />
          <Toggle
            checked={asaas.enableCreditCard}
            onChange={v => setAsaas('enableCreditCard', v)}
            label="Cartão de Crédito"
            description="Visa, Mastercard, Elo, Amex"
          />
          <Toggle
            checked={asaas.enableDebitCard}
            onChange={v => setAsaas('enableDebitCard', v)}
            label="Cartão de Débito"
            description="Débito à vista"
          />
        </div>
      </SectionCard>

      {/* PIX */}
      {asaas.enablePix && (
        <SectionCard
          title="Configurações do PIX"
          description="Parâmetros da cobrança via PIX"
          icon={<span className="text-sm font-bold text-white">PIX</span>}
          iconBg="linear-gradient(135deg,#00b4d8,#0077b6)"
        >
          <Field label="Expiração do QR Code (minutos)" hint="Tempo até o QR Code expirar (mín. 5, máx. 1440)">
            <Input
              type="number"
              value={asaas.pixExpirationMinutes}
              min={5} max={1440}
              onChange={e => setAsaas('pixExpirationMinutes', Number(e.target.value))}
            />
          </Field>
        </SectionCard>
      )}

      {/* Boleto */}
      {asaas.enableBoleto && (
        <SectionCard
          title="Configurações do Boleto"
          description="Vencimento, multa e juros"
          icon={<span className="text-xs font-bold text-white">BOL</span>}
          iconBg="linear-gradient(135deg,#f59e0b,#d97706)"
        >
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Dias para Vencimento" hint="A partir da emissão">
              <Input
                type="number"
                value={asaas.boletoDueDays}
                min={1} max={30}
                onChange={e => setAsaas('boletoDueDays', Number(e.target.value))}
              />
            </Field>
            <Field label="Multa por Atraso (%)" hint="Percentual sobre o valor">
              <Input
                type="number"
                value={asaas.boletoFinePercent}
                min={0} max={10} step={0.1}
                onChange={e => setAsaas('boletoFinePercent', Number(e.target.value))}
              />
            </Field>
            <Field label="Juros ao Mês (%)" hint="Percentual mensal">
              <Input
                type="number"
                value={asaas.boletoInterestPercent}
                min={0} max={5} step={0.1}
                onChange={e => setAsaas('boletoInterestPercent', Number(e.target.value))}
              />
            </Field>
          </div>
          <Field label="Descrição no Boleto" hint="Texto exibido na linha de descrição">
            <Input
              value={asaas.boletoDescription}
              onChange={e => setAsaas('boletoDescription', e.target.value)}
              placeholder="Pagamento de curso — Plataforma KeaLearning"
            />
          </Field>
        </SectionCard>
      )}

      {/* Cartão de crédito */}
      {asaas.enableCreditCard && (
        <SectionCard
          title="Configurações do Cartão"
          description="Parcelamento e identificação na fatura"
          icon={<CreditCard size={16} className="text-white" />}
          iconBg="linear-gradient(135deg,#6366f1,#8b5cf6)"
        >
          <Field label="Soft Descriptor" hint="Nome exibido na fatura do cartão (máx. 13 caracteres)">
            <Input
              value={asaas.cardSoftDescriptor}
              maxLength={13}
              onChange={e => setAsaas('cardSoftDescriptor', e.target.value.toUpperCase())}
              placeholder="KEALEARNING"
              className="font-mono uppercase"
            />
          </Field>
          <Toggle
            checked={asaas.enableInstallments}
            onChange={v => setAsaas('enableInstallments', v)}
            label="Parcelamento"
            description="Permite dividir o pagamento em parcelas"
          />
          {asaas.enableInstallments && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Máximo de Parcelas" hint="De 2 a 12x">
                <Input
                  type="number"
                  value={asaas.maxInstallments}
                  min={2} max={12}
                  onChange={e => setAsaas('maxInstallments', Number(e.target.value))}
                />
              </Field>
              <Field label="Valor Mínimo por Parcela (R$)">
                <Input
                  type="number"
                  value={asaas.minInstallmentValue}
                  min={1}
                  onChange={e => setAsaas('minInstallmentValue', Number(e.target.value))}
                />
              </Field>
            </div>
          )}
        </SectionCard>
      )}

      {/* Assinaturas */}
      <SectionCard
        title="Assinaturas Recorrentes"
        description="Cobranças automáticas periódicas"
        icon={<span className="text-sm">🔄</span>}
        iconBg="linear-gradient(135deg,#8b5cf6,#6366f1)"
      >
        <Toggle
          checked={asaas.enableSubscription}
          onChange={v => setAsaas('enableSubscription', v)}
          label="Habilitar Assinaturas"
          description="Cobranças recorrentes automáticas via Asaas"
        />
        {asaas.enableSubscription && (
          <Field label="Ciclo de Cobrança Padrão">
            <select
              value={asaas.subscriptionCycle}
              onChange={e => setAsaas('subscriptionCycle', e.target.value)}
              className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50"
            >
              {SUBSCRIPTION_CYCLES.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </Field>
        )}
      </SectionCard>

      {/* Split de pagamento */}
      <SectionCard
        title="Split de Pagamento"
        description="Divisão automática de receita entre contas Asaas"
        icon={<span className="text-sm">✂️</span>}
        iconBg="linear-gradient(135deg,#f59e0b,#ef4444)"
        badge="Avançado" badgeColor="bg-amber-100 text-amber-700"
      >
        <Toggle
          checked={asaas.enableSplitPayment}
          onChange={v => setAsaas('enableSplitPayment', v)}
          label="Habilitar Split"
          description="Repassa automaticamente parte do valor para outra carteira"
        />
        {asaas.enableSplitPayment && (
          <div className="space-y-4">
            <Field label="Wallet ID do Destinatário" hint="ID da carteira Asaas que receberá o split">
              <Input
                value={asaas.splitWalletId}
                onChange={e => setAsaas('splitWalletId', e.target.value)}
                placeholder="wal_xxxxxxxxxxxxxxxx"
              />
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Valor Fixo (R$)" hint="0 para não usar valor fixo">
                <Input
                  type="number"
                  value={asaas.splitFixedValue}
                  min={0} step={0.01}
                  onChange={e => setAsaas('splitFixedValue', Number(e.target.value))}
                />
              </Field>
              <Field label="Percentual (%)" hint="0 para não usar percentual">
                <Input
                  type="number"
                  value={asaas.splitPercentage}
                  min={0} max={100} step={0.1}
                  onChange={e => setAsaas('splitPercentage', Number(e.target.value))}
                />
              </Field>
            </div>
          </div>
        )}
      </SectionCard>

      {/* Webhooks */}
      <SectionCard
        title="Webhooks"
        description="Notificações automáticas de eventos de pagamento"
        icon={<span className="text-sm">🔔</span>}
        iconBg="linear-gradient(135deg,#06b6d4,#3b82f6)"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="URL do Webhook" hint="Endpoint que receberá os eventos POST">
            <Input
              value={asaas.webhookUrl}
              onChange={e => setAsaas('webhookUrl', e.target.value)}
              placeholder="https://seudominio.com/api/webhooks/asaas"
            />
          </Field>
          <Field label="Token de Autenticação" hint="Enviado no header Authorization">
            <Input
              type="password"
              value={asaas.webhookToken}
              onChange={e => setAsaas('webhookToken', e.target.value)}
              placeholder="••••••••••••••••••••••••"
            />
          </Field>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-700 mb-2">Eventos monitorados</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {ALL_WEBHOOK_EVENTS.map(ev => (
              <button
                key={ev.id}
                type="button"
                onClick={() => toggleWebhookEvent(ev.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-medium text-left transition-all duration-200 ${
                  isEventActive(ev.id)
                    ? 'border-indigo-400 bg-indigo-50 text-indigo-700'
                    : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-300'
                }`}
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  isEventActive(ev.id) ? 'bg-indigo-500' : 'bg-slate-300'
                }`} />
                {ev.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <Toggle
            checked={asaas.notifyOnPaymentReceived}
            onChange={v => setAsaas('notifyOnPaymentReceived', v)}
            label="Notificar pagamento recebido"
            description="Envia e-mail ao aluno ao confirmar"
          />
          <Toggle
            checked={asaas.notifyOnPaymentOverdue}
            onChange={v => setAsaas('notifyOnPaymentOverdue', v)}
            label="Notificar pagamento vencido"
            description="Lembra o aluno sobre boleto vencido"
          />
        </div>
      </SectionCard>

      {/* Configurações gerais */}
      <SectionCard
        title="Configurações Gerais"
        description="Moeda e período de teste gratuito"
        icon={<CreditCard size={16} className="text-white" />}
        iconBg="linear-gradient(135deg,#f59e0b,#f97316)"
      >
        <Field label="Moeda">
          <select
            value={payment.currency}
            onChange={e => set('currency', e.target.value)}
            className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm focus:outline-none focus:border-indigo-400 bg-slate-50"
          >
            <option value="BRL">BRL — Real Brasileiro</option>
            <option value="USD">USD — Dólar Americano</option>
            <option value="EUR">EUR — Euro</option>
          </select>
        </Field>
        <Toggle
          checked={payment.enableTrialPeriod}
          onChange={v => set('enableTrialPeriod', v)}
          label="Período de Teste Gratuito"
          description="Libera acesso antes de cobrar"
        />
        {payment.enableTrialPeriod && (
          <Field label="Duração do Trial (dias)">
            <Input
              type="number"
              value={payment.trialDays}
              min={1} max={90}
              onChange={e => set('trialDays', Number(e.target.value))}
            />
          </Field>
        )}
      </SectionCard>
    </div>
  )
}

// ── Security Page ──────────────────────────────────────────────
export function SecurityPage() {
  const { config, updateConfig } = usePlatform()
  const security = config.security

  const set = (key: keyof typeof security, value: unknown) =>
    updateConfig('security', { ...security, [key]: value })

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="animate-fade-up">
        <h1 className="text-xl font-extrabold text-slate-800">Segurança</h1>
        <p className="text-slate-400 text-sm mt-1">Proteja a plataforma e os dados dos seus alunos</p>
      </div>

      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 animate-fade-up delay-100">
        <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-amber-800 text-sm">Atenção</p>
          <p className="text-amber-700 text-xs mt-0.5">Alterações de segurança entram em vigor imediatamente após salvar. Certifique-se de testar em ambiente de desenvolvimento primeiro.</p>
        </div>
      </div>

      <SectionCard title="Autenticação" description="Controle de acesso e sessões"
        icon={<Lock size={16} className="text-white" />} iconBg="linear-gradient(135deg,#ef4444,#dc2626)">
        <Toggle checked={security.enableTwoFactor} onChange={v => set('enableTwoFactor', v)}
          label="Autenticação em Dois Fatores (2FA)" description="Exige código TOTP no login" />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Timeout de Sessão (minutos)" hint="Tempo de inatividade antes do logout automático">
            <Input type="number" value={security.sessionTimeoutMinutes} min={5} max={1440}
              onChange={e => set('sessionTimeoutMinutes', Number(e.target.value))} />
          </Field>
          <Field label="Máximo de Tentativas de Login" hint="Bloqueia após N tentativas falhas">
            <Input type="number" value={security.maxLoginAttempts} min={3} max={20}
              onChange={e => set('maxLoginAttempts', Number(e.target.value))} />
          </Field>
        </div>
        <Toggle checked={security.enableCaptcha} onChange={v => set('enableCaptcha', v)}
          label="CAPTCHA no Login" description="Proteção contra bots (reCAPTCHA v3)" />
        {security.enableCaptcha && (
          <Field label="Site Key do reCAPTCHA">
            <Input value={security.captchaSiteKey} onChange={e => set('captchaSiteKey', e.target.value)}
              placeholder="6Le••••••••••••••••••••••••••••••••••••••" />
          </Field>
        )}
      </SectionCard>

      <SectionCard title="Senhas" description="Requisitos de complexidade"
        icon={<Shield size={16} className="text-white" />} iconBg="linear-gradient(135deg,#8b5cf6,#6366f1)">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Comprimento Mínimo">
            <Input type="number" value={security.passwordMinLength} min={6} max={32}
              onChange={e => set('passwordMinLength', Number(e.target.value))} />
          </Field>
        </div>
        <Toggle checked={security.requireSpecialChar} onChange={v => set('requireSpecialChar', v)}
          label="Exigir Caractere Especial" description="Senha deve conter !@#$%^&*" />
      </SectionCard>

      <SectionCard title="Controle de Acesso" description="Restrições de IP e domínio"
        icon={<Shield size={16} className="text-white" />} iconBg="linear-gradient(135deg,#06b6d4,#3b82f6)">
        <Toggle checked={security.enableIpWhitelist} onChange={v => set('enableIpWhitelist', v)}
          label="Whitelist de IPs (Admin)" description="Restringe acesso ao painel admin por IP" />
        {security.enableIpWhitelist && (
          <Field label="IPs Permitidos" hint="Um IP por linha (ex: 192.168.1.1)">
            <textarea value={security.ipWhitelist.join('\n')}
              onChange={e => set('ipWhitelist', e.target.value.split('\n').filter(Boolean))}
              rows={4} placeholder="192.168.1.1&#10;10.0.0.0/24"
              className="w-full px-3 py-2.5 border-2 border-slate-100 rounded-xl text-sm font-mono focus:outline-none focus:border-indigo-400 bg-slate-50 resize-none" />
          </Field>
        )}
        <Toggle checked={security.enableAuditLog} onChange={v => set('enableAuditLog', v)}
          label="Log de Auditoria" description="Registra todas as ações administrativas" />
      </SectionCard>
    </div>
  )
}
