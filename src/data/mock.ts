import type {
  User, Course, Certificate, HistoryEntry,
  AdminStudent, AdminCourse, Plan, PlatformConfig, CourseModule,
} from '../types'

// ── helpers ────────────────────────────────────────────────────
const mkLessons = (moduleId: string, titles: string[], durations: string[]) =>
  titles.map((title, i) => ({
    id: `${moduleId}-l${i + 1}`, title, duration: durations[i] ?? '10:00',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', order: i + 1, isFree: i === 0,
  }))

const mkModule = (id: string, title: string, order: number, lessons: ReturnType<typeof mkLessons>): CourseModule =>
  ({ id, title, order, lessons })

// ── Student mock ───────────────────────────────────────────────
export const mockUser: User = {
  id: '1', name: 'Ana Silva', email: 'ana.silva@email.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
  enrolledAt: '2024-01-15', role: 'student',
}
export const mockAdmin: User = {
  id: 'admin-1', name: 'Carlos Admin', email: 'admin@kealearning.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
  enrolledAt: '2023-01-01', role: 'admin',
}

export const mockCourses: Course[] = [
  {
    id: '1', title: 'React do Zero ao Avançado',
    description: 'Aprenda React com hooks, context API, performance e muito mais.',
    instructor: 'Carlos Mendes',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
    duration: '42h', totalLessons: 8, completedLessons: 8,
    status: 'completed', category: 'Frontend', progress: 100,
    enrolledAt: '2024-01-20', completedAt: '2024-03-10',
    modules: [
      mkModule('1-m1', 'Fundamentos do React', 1, mkLessons('1-m1',
        ['Introdução ao React', 'JSX e Componentes', 'Props e State'],
        ['12:30', '18:45', '22:10'])),
      mkModule('1-m2', 'Hooks Essenciais', 2, mkLessons('1-m2',
        ['useState e useEffect', 'useContext', 'useReducer', 'Hooks customizados'],
        ['25:00', '20:15', '18:30', '30:00'])),
      mkModule('1-m3', 'Performance', 3, mkLessons('1-m3',
        ['useMemo e useCallback'],
        ['28:00'])),
    ],
  },
  {
    id: '2', title: 'TypeScript para Desenvolvedores',
    description: 'Domine TypeScript e escreva código mais seguro e escalável.',
    instructor: 'Fernanda Costa',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop',
    duration: '28h', totalLessons: 9, completedLessons: 6,
    status: 'in_progress', category: 'Linguagens', progress: 65,
    enrolledAt: '2024-03-15',
    modules: [
      mkModule('2-m1', 'Tipos Básicos', 1, mkLessons('2-m1',
        ['Introdução ao TypeScript', 'Tipos primitivos', 'Arrays e Tuplas'],
        ['15:00', '20:00', '18:00'])),
      mkModule('2-m2', 'Tipos Avançados', 2, mkLessons('2-m2',
        ['Generics', 'Utility Types', 'Decorators'],
        ['25:00', '22:00', '30:00'])),
      mkModule('2-m3', 'TypeScript na Prática', 3, mkLessons('2-m3',
        ['TypeScript com React', 'TypeScript com Node', 'Projeto Final'],
        ['35:00', '30:00', '45:00'])),
    ],
  },
  {
    id: '3', title: 'Node.js e APIs RESTful',
    description: 'Construa APIs robustas com Node.js, Express e boas práticas.',
    instructor: 'Ricardo Alves',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=225&fit=crop',
    duration: '35h', totalLessons: 8, completedLessons: 2,
    status: 'in_progress', category: 'Backend', progress: 21,
    enrolledAt: '2024-04-01',
    modules: [
      mkModule('3-m1', 'Fundamentos Node.js', 1, mkLessons('3-m1',
        ['Introdução ao Node.js', 'Módulos e NPM'],
        ['20:00', '18:00'])),
      mkModule('3-m2', 'Express Framework', 2, mkLessons('3-m2',
        ['Rotas e Middlewares', 'Autenticação JWT', 'Upload de arquivos'],
        ['25:00', '30:00', '22:00'])),
      mkModule('3-m3', 'Banco de Dados', 3, mkLessons('3-m3',
        ['PostgreSQL com Prisma', 'MongoDB com Mongoose', 'Cache com Redis'],
        ['35:00', '30:00', '25:00'])),
    ],
  },
  {
    id: '4', title: 'UI/UX Design Fundamentals',
    description: 'Princípios de design, prototipagem e experiência do usuário.',
    instructor: 'Juliana Rocha',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop',
    duration: '20h', totalLessons: 6, completedLessons: 0,
    status: 'not_started', category: 'Design', progress: 0,
    enrolledAt: '2024-04-10',
    modules: [
      mkModule('4-m1', 'Princípios de Design', 1, mkLessons('4-m1',
        ['Teoria das Cores', 'Tipografia', 'Grid e Layout'],
        ['18:00', '15:00', '20:00'])),
      mkModule('4-m2', 'Prototipagem', 2, mkLessons('4-m2',
        ['Wireframes', 'Protótipos no Figma', 'Testes de Usabilidade'],
        ['22:00', '35:00', '28:00'])),
    ],
  },
  {
    id: '5', title: 'AWS Cloud Practitioner',
    description: 'Fundamentos de cloud computing com Amazon Web Services.',
    instructor: 'Paulo Souza',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop',
    duration: '30h', totalLessons: 7, completedLessons: 7,
    status: 'completed', category: 'Cloud', progress: 100,
    enrolledAt: '2023-11-01', completedAt: '2024-01-05',
    modules: [
      mkModule('5-m1', 'Fundamentos AWS', 1, mkLessons('5-m1',
        ['O que é Cloud Computing', 'Regiões e AZs', 'IAM e Segurança'],
        ['15:00', '12:00', '25:00'])),
      mkModule('5-m2', 'Serviços Principais', 2, mkLessons('5-m2',
        ['EC2 e S3', 'RDS e DynamoDB', 'Lambda e API Gateway', 'CloudFront e Route53'],
        ['30:00', '28:00', '25:00', '22:00'])),
    ],
  },
  {
    id: '6', title: 'Docker e Kubernetes',
    description: 'Containerização e orquestração de aplicações modernas.',
    instructor: 'Marcos Lima',
    thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400&h=225&fit=crop',
    duration: '25h', totalLessons: 6, completedLessons: 0,
    status: 'not_started', category: 'DevOps', progress: 0,
    enrolledAt: '2024-04-20',
    modules: [
      mkModule('6-m1', 'Docker', 1, mkLessons('6-m1',
        ['Containers e Imagens', 'Dockerfile', 'Docker Compose'],
        ['20:00', '25:00', '30:00'])),
      mkModule('6-m2', 'Kubernetes', 2, mkLessons('6-m2',
        ['Pods e Deployments', 'Services e Ingress', 'Helm Charts'],
        ['28:00', '25:00', '35:00'])),
    ],
  },
]

export const mockCertificates: Certificate[] = [
  { id: 'cert-1', courseId: '1', courseTitle: 'React do Zero ao Avançado', issuedAt: '2024-03-10', instructor: 'Carlos Mendes', credentialId: 'KEA-2024-001-REACT' },
  { id: 'cert-2', courseId: '5', courseTitle: 'AWS Cloud Practitioner', issuedAt: '2024-01-05', instructor: 'Paulo Souza', credentialId: 'KEA-2024-002-AWS' },
]

export const mockHistory: HistoryEntry[] = [
  { id: 'h1', courseId: '2', courseTitle: 'TypeScript para Desenvolvedores', action: 'Aula concluída: Generics Avançados', date: '2024-04-22', progress: 65 },
  { id: 'h2', courseId: '3', courseTitle: 'Node.js e APIs RESTful', action: 'Aula concluída: Middlewares Express', date: '2024-04-21', progress: 21 },
  { id: 'h3', courseId: '2', courseTitle: 'TypeScript para Desenvolvedores', action: 'Aula concluída: Decorators', date: '2024-04-20', progress: 60 },
  { id: 'h4', courseId: '1', courseTitle: 'React do Zero ao Avançado', action: 'Curso concluído!', date: '2024-03-10', progress: 100 },
  { id: 'h5', courseId: '3', courseTitle: 'Node.js e APIs RESTful', action: 'Iniciou o curso', date: '2024-04-01', progress: 0 },
  { id: 'h6', courseId: '5', courseTitle: 'AWS Cloud Practitioner', action: 'Curso concluído!', date: '2024-01-05', progress: 100 },
  { id: 'h7', courseId: '2', courseTitle: 'TypeScript para Desenvolvedores', action: 'Aula concluída: Utility Types', date: '2024-04-18', progress: 55 },
  { id: 'h8', courseId: '4', courseTitle: 'UI/UX Design Fundamentals', action: 'Matriculou-se no curso', date: '2024-04-10', progress: 0 },
]

// ── Admin mock ─────────────────────────────────────────────────
export const mockAdminStudents: AdminStudent[] = [
  { id: 's1', name: 'Ana Silva', email: 'ana.silva@email.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana', plan: 'pro', status: 'active', enrolledCourses: 6, completedCourses: 2, joinedAt: '2024-01-15', lastAccess: '2024-04-22' },
  { id: 's2', name: 'Bruno Costa', email: 'bruno.costa@email.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bruno', plan: 'basic', status: 'active', enrolledCourses: 3, completedCourses: 1, joinedAt: '2024-02-10', lastAccess: '2024-04-20' },
  { id: 's3', name: 'Carla Mendes', email: 'carla@email.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carla', plan: 'free', status: 'active', enrolledCourses: 1, completedCourses: 0, joinedAt: '2024-03-05', lastAccess: '2024-04-18' },
  { id: 's4', name: 'Diego Rocha', email: 'diego@email.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Diego', plan: 'enterprise', status: 'active', enrolledCourses: 12, completedCourses: 8, joinedAt: '2023-11-20', lastAccess: '2024-04-22' },
  { id: 's5', name: 'Elena Souza', email: 'elena@email.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena', plan: 'pro', status: 'inactive', enrolledCourses: 4, completedCourses: 2, joinedAt: '2024-01-30', lastAccess: '2024-03-15' },
  { id: 's6', name: 'Felipe Lima', email: 'felipe@email.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felipe', plan: 'basic', status: 'suspended', enrolledCourses: 2, completedCourses: 0, joinedAt: '2024-02-28', lastAccess: '2024-04-01' },
]

export const mockAdminCourses: AdminCourse[] = mockCourses.map(c => ({
  id: `ac${c.id}`, title: c.title, instructor: c.instructor, category: c.category,
  thumbnail: c.thumbnail, status: 'published' as const,
  students: Math.floor(Math.random() * 2000) + 100,
  lessons: c.totalLessons, duration: c.duration,
  revenue: Math.floor(Math.random() * 100000) + 10000,
  rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
  createdAt: c.enrolledAt, modules: c.modules,
}))

export const mockPlans: Plan[] = [
  { id: 'p1', name: 'Free', price: 0, interval: 'monthly', description: 'Para começar a aprender', features: ['1 curso', '5 alunos', 'Suporte por email', 'Certificados básicos'], maxCourses: 1, maxStudents: 5, hasCdn: false, hasCustomDomain: false, hasWhiteLabel: false, isPopular: false, isActive: true, trialDays: 0 },
  { id: 'p2', name: 'Basic', price: 97, interval: 'monthly', description: 'Para criadores iniciantes', features: ['10 cursos', '100 alunos', 'CDN básico', 'Suporte prioritário', 'Certificados personalizados'], maxCourses: 10, maxStudents: 100, hasCdn: true, hasCustomDomain: false, hasWhiteLabel: false, isPopular: false, isActive: true, trialDays: 7 },
  { id: 'p3', name: 'Pro', price: 197, interval: 'monthly', description: 'Para negócios em crescimento', features: ['Cursos ilimitados', '1.000 alunos', 'CDN avançado', 'Domínio personalizado', 'White Label parcial', 'Panda Video + Bunny'], maxCourses: -1, maxStudents: 1000, hasCdn: true, hasCustomDomain: true, hasWhiteLabel: true, isPopular: true, isActive: true, trialDays: 14 },
  { id: 'p4', name: 'Enterprise', price: 497, interval: 'monthly', description: 'Para grandes operações', features: ['Cursos ilimitados', 'Alunos ilimitados', 'CDN dedicado', 'White Label completo', 'API access', 'SLA 99.9%', 'Gerente dedicado'], maxCourses: -1, maxStudents: -1, hasCdn: true, hasCustomDomain: true, hasWhiteLabel: true, isPopular: false, isActive: true, trialDays: 14 },
]

export const defaultPlatformConfig: PlatformConfig = {
  whiteLabel: { platformName: 'KeaLearning', platformSlogan: 'Aprenda. Evolua. Conquiste.', logoUrl: '', faviconUrl: '', primaryColor: '#6366f1', secondaryColor: '#a855f7', accentColor: '#ec4899', fontFamily: 'Inter', borderRadius: '2xl', customDomain: '', supportEmail: 'suporte@kealearning.com', supportPhone: '+55 11 99999-9999', footerText: '© 2024 KeaLearning. Todos os direitos reservados.', loginBgGradient: 'linear-gradient(135deg, #1e1b4b, #312e81, #4c1d95)', showPoweredBy: true, metaTitle: 'KeaLearning — Plataforma de Ensino', metaDescription: 'A melhor plataforma de ensino online do Brasil.' },
  cdn: { provider: 'bunny', enableCdn: true, maxFileSizeMb: 500, allowedExtensions: ['mp4', 'pdf', 'jpg', 'png', 'webp', 'zip'], customOriginUrl: '', bunny: { storageZoneName: '', apiKey: '', pullZoneUrl: '', storageRegion: 'BR', enableOptimization: true, enableWebp: true, enableGzip: true, cacheExpiry: 30 } },
  video: { provider: 'pandavideo', enableAutoplay: false, enablePictureInPicture: true, resumePlayback: true, trackProgress: true, customEmbedUrl: '', pandavideo: { apiKey: '', libraryId: '', playerColor: '#6366f1', enableDrm: true, enableSubtitles: true, defaultQuality: 'auto', allowDownload: false, watermarkText: '', enableWatermark: false }, bunnyStream: { libraryId: '', apiKey: '', cdnHostname: '', playerColor: '#6366f1', enableDrm: true, enableSubtitles: true, allowDownload: false } },
  email: { provider: 'smtp', fromName: 'KeaLearning', fromEmail: 'noreply@kealearning.com', smtpHost: '', smtpPort: 587, smtpUser: '', smtpPassword: '', apiKey: '', enableWelcomeEmail: true, enableCertificateEmail: true, enableProgressEmail: false },
  payment: { asaas: { enabled: false, environment: 'sandbox', apiKey: '', walletId: '', webhookUrl: '', webhookToken: '', webhookEvents: ['PAYMENT_RECEIVED', 'PAYMENT_CONFIRMED', 'PAYMENT_OVERDUE', 'PAYMENT_REFUNDED', 'SUBSCRIPTION_CREATED', 'SUBSCRIPTION_DELETED'], enableBoleto: true, enablePix: true, enableCreditCard: true, enableDebitCard: false, boletoDueDays: 3, boletoDescription: 'Pagamento de curso', boletoFinePercent: 2, boletoInterestPercent: 1, pixExpirationMinutes: 30, cardSoftDescriptor: 'KEALEARNING', enableInstallments: true, maxInstallments: 12, minInstallmentValue: 10, enableSubscription: true, subscriptionCycle: 'MONTHLY', enableSplitPayment: false, splitWalletId: '', splitFixedValue: 0, splitPercentage: 0, enablePaymentNotifications: true, notifyOnPaymentReceived: true, notifyOnPaymentOverdue: true }, currency: 'BRL', enableTrialPeriod: true, trialDays: 7 },
  security: { enableTwoFactor: false, sessionTimeoutMinutes: 60, maxLoginAttempts: 5, enableCaptcha: false, captchaSiteKey: '', allowedDomains: [], enableIpWhitelist: false, ipWhitelist: [], enableAuditLog: true, passwordMinLength: 8, requireSpecialChar: true },
  updatedAt: new Date().toISOString(),
}
