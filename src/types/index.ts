// ── Student types ──────────────────────────────────────────────
export interface User {
  id: string; name: string; email: string; avatar: string
  enrolledAt: string; role: 'student' | 'admin'
}

export type CourseStatus = 'not_started' | 'in_progress' | 'completed'

export interface Lesson {
  id: string; title: string; duration: string
  videoUrl: string; order: number; isFree: boolean
}

export interface CourseModule {
  id: string; title: string; order: number; lessons: Lesson[]
}

export interface Course {
  id: string; title: string; description: string; instructor: string
  thumbnail: string; duration: string; totalLessons: number
  completedLessons: number; status: CourseStatus; category: string
  progress: number; enrolledAt: string; completedAt?: string
  modules: CourseModule[]
}

export interface Certificate {
  id: string; courseId: string; courseTitle: string
  issuedAt: string; instructor: string; credentialId: string
}

export interface HistoryEntry {
  id: string; courseId: string; courseTitle: string
  action: string; date: string; progress: number
}

// ── Admin — White Label ────────────────────────────────────────
export interface WhiteLabelConfig {
  platformName: string; platformSlogan: string; logoUrl: string
  faviconUrl: string; primaryColor: string; secondaryColor: string
  accentColor: string; fontFamily: string
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
  customDomain: string; supportEmail: string; supportPhone: string
  footerText: string; loginBgGradient: string; showPoweredBy: boolean
  metaTitle: string; metaDescription: string
}

// ── Admin — CDN ────────────────────────────────────────────────
export type CdnProvider = 'bunny' | 'cloudflare' | 'custom' | 'none'

export interface BunnyCdnConfig {
  storageZoneName: string; apiKey: string; pullZoneUrl: string
  storageRegion: 'DE' | 'NY' | 'LA' | 'SG' | 'SYD' | 'BR'
  enableOptimization: boolean; enableWebp: boolean
  enableGzip: boolean; cacheExpiry: number
}

export interface CdnConfig {
  provider: CdnProvider; bunny: BunnyCdnConfig; customOriginUrl: string
  enableCdn: boolean; maxFileSizeMb: number; allowedExtensions: string[]
}

// ── Admin — Video ──────────────────────────────────────────────
export type VideoProvider = 'pandavideo' | 'bunny_stream' | 'vimeo' | 'youtube' | 'custom'

export interface PandaVideoConfig {
  apiKey: string; libraryId: string; playerColor: string
  enableDrm: boolean; enableSubtitles: boolean
  defaultQuality: '360p' | '480p' | '720p' | '1080p' | 'auto'
  allowDownload: boolean; watermarkText: string; enableWatermark: boolean
}

export interface BunnyStreamConfig {
  libraryId: string; apiKey: string; cdnHostname: string
  playerColor: string; enableDrm: boolean
  enableSubtitles: boolean; allowDownload: boolean
}

export interface VideoConfig {
  provider: VideoProvider; pandavideo: PandaVideoConfig
  bunnyStream: BunnyStreamConfig; customEmbedUrl: string
  enableAutoplay: boolean; enablePictureInPicture: boolean
  resumePlayback: boolean; trackProgress: boolean
}

// ── Admin — Email ──────────────────────────────────────────────
export type EmailProvider = 'smtp' | 'sendgrid' | 'mailgun' | 'ses'

export interface EmailConfig {
  provider: EmailProvider; fromName: string; fromEmail: string
  smtpHost: string; smtpPort: number; smtpUser: string
  smtpPassword: string; apiKey: string; enableWelcomeEmail: boolean
  enableCertificateEmail: boolean; enableProgressEmail: boolean
}

// ── Admin — Payment ────────────────────────────────────────────
export type AsaasEnvironment = 'sandbox' | 'production'
export type AsaasWebhookEvent =
  | 'PAYMENT_RECEIVED' | 'PAYMENT_CONFIRMED' | 'PAYMENT_OVERDUE'
  | 'PAYMENT_DELETED' | 'PAYMENT_REFUNDED' | 'PAYMENT_CHARGEBACK'
  | 'SUBSCRIPTION_CREATED' | 'SUBSCRIPTION_UPDATED' | 'SUBSCRIPTION_DELETED'

export interface AsaasConfig {
  enabled: boolean; environment: AsaasEnvironment; apiKey: string
  walletId: string; webhookUrl: string; webhookToken: string
  webhookEvents: AsaasWebhookEvent[]; enableBoleto: boolean
  enablePix: boolean; enableCreditCard: boolean; enableDebitCard: boolean
  boletoDueDays: number; boletoDescription: string
  boletoFinePercent: number; boletoInterestPercent: number
  pixExpirationMinutes: number; cardSoftDescriptor: string
  enableInstallments: boolean; maxInstallments: number
  minInstallmentValue: number; enableSubscription: boolean
  subscriptionCycle: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'SEMIANNUALLY' | 'YEARLY'
  enableSplitPayment: boolean; splitWalletId: string
  splitFixedValue: number; splitPercentage: number
  enablePaymentNotifications: boolean; notifyOnPaymentReceived: boolean
  notifyOnPaymentOverdue: boolean
}

export interface PaymentConfig {
  asaas: AsaasConfig; currency: string
  enableTrialPeriod: boolean; trialDays: number
}

// ── Admin — Security ───────────────────────────────────────────
export interface SecurityConfig {
  enableTwoFactor: boolean; sessionTimeoutMinutes: number
  maxLoginAttempts: number; enableCaptcha: boolean
  captchaSiteKey: string; allowedDomains: string[]
  enableIpWhitelist: boolean; ipWhitelist: string[]
  enableAuditLog: boolean; passwordMinLength: number
  requireSpecialChar: boolean
}

// ── Admin — Platform ───────────────────────────────────────────
export interface PlatformConfig {
  whiteLabel: WhiteLabelConfig; cdn: CdnConfig; video: VideoConfig
  email: EmailConfig; payment: PaymentConfig; security: SecurityConfig
  updatedAt: string
}

// ── Admin — Users & Courses ────────────────────────────────────
export interface AdminStudent {
  id: string; name: string; email: string; avatar: string
  plan: 'free' | 'basic' | 'pro' | 'enterprise'
  status: 'active' | 'inactive' | 'suspended'
  enrolledCourses: number; completedCourses: number
  joinedAt: string; lastAccess: string
}

export interface AdminCourse {
  id: string; title: string; instructor: string; category: string
  thumbnail: string; status: 'published' | 'draft' | 'archived'
  students: number; lessons: number; duration: string
  revenue: number; rating: number; createdAt: string
  modules: CourseModule[]
}

export interface Plan {
  id: string; name: string; price: number
  interval: 'monthly' | 'yearly'; features: string[]
  maxCourses: number; maxStudents: number; hasCdn: boolean
  hasCustomDomain: boolean; hasWhiteLabel: boolean
  isPopular: boolean; isActive: boolean
  description: string; trialDays: number
}

export interface DashboardMetric {
  label: string; value: string | number; change: number; changeLabel: string
}
