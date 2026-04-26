import { jsPDF } from 'jspdf'
import type { Certificate } from '../types'

export function useCertificatePdf() {
  const download = (cert: Certificate, studentName: string) => {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
    const W = 297
    const H = 210

    // ── Background ──────────────────────────────────────────────
    doc.setFillColor(15, 23, 42)          // slate-900
    doc.rect(0, 0, W, H, 'F')

    // Borda decorativa externa
    doc.setDrawColor(99, 102, 241)        // indigo-500
    doc.setLineWidth(1.2)
    doc.rect(8, 8, W - 16, H - 16, 'S')

    // Borda interna fina
    doc.setDrawColor(168, 85, 247)        // purple-500
    doc.setLineWidth(0.4)
    doc.rect(12, 12, W - 24, H - 24, 'S')

    // Cantos decorativos
    const corner = (x: number, y: number, rx: number, ry: number) => {
      doc.setDrawColor(250, 204, 21)      // yellow-400
      doc.setLineWidth(0.8)
      doc.line(x, y, x + rx, y)
      doc.line(x, y, x, y + ry)
    }
    corner(14, 14, 12, 12)
    corner(W - 14, 14, -12, 12)
    corner(14, H - 14, 12, -12)
    corner(W - 14, H - 14, -12, -12)

    // ── Faixa superior gradiente simulada ───────────────────────
    for (let i = 0; i < 8; i++) {
      const r = Math.round(99 + (236 - 99) * (i / 7))
      const g = Math.round(102 + (72 - 102) * (i / 7))
      const b = Math.round(241 + (153 - 241) * (i / 7))
      doc.setFillColor(r, g, b)
      doc.rect(0, i, W, 1, 'F')
    }

    // ── Ícone de troféu (texto) ──────────────────────────────────
    doc.setFontSize(28)
    doc.text('🏆', W / 2, 32, { align: 'center' })

    // ── Título principal ─────────────────────────────────────────
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    const platform = 'K E A L E A R N I N G'
    doc.text(platform, W / 2, 42, { align: 'center' })

    doc.setFontSize(22)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(250, 204, 21)       // yellow-400
    doc.text('CERTIFICADO DE CONCLUSÃO', W / 2, 56, { align: 'center' })

    // Linha decorativa sob o título
    doc.setDrawColor(250, 204, 21)
    doc.setLineWidth(0.6)
    doc.line(W / 2 - 55, 59, W / 2 + 55, 59)

    // ── Texto "Certificamos que" ──────────────────────────────────
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(148, 163, 184)      // slate-400
    doc.text('Certificamos que', W / 2, 72, { align: 'center' })

    // ── Nome do aluno ─────────────────────────────────────────────
    doc.setFontSize(28)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(255, 255, 255)
    doc.text(studentName, W / 2, 88, { align: 'center' })

    // Linha sob o nome
    const nameWidth = doc.getTextWidth(studentName)
    doc.setDrawColor(99, 102, 241)
    doc.setLineWidth(0.5)
    doc.line(W / 2 - nameWidth / 2, 91, W / 2 + nameWidth / 2, 91)

    // ── Texto "concluiu com êxito o curso" ────────────────────────
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(148, 163, 184)
    doc.text('concluiu com êxito o curso', W / 2, 101, { align: 'center' })

    // ── Nome do curso ─────────────────────────────────────────────
    doc.setFontSize(17)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(167, 139, 250)      // violet-400
    const courseLines = doc.splitTextToSize(cert.courseTitle, 180)
    doc.text(courseLines, W / 2, 113, { align: 'center' })

    // ── Carga horária ─────────────────────────────────────────────
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 116, 139)
    doc.text('com carga horária de 40 horas', W / 2, 126, { align: 'center' })

    // ── Divisor ───────────────────────────────────────────────────
    doc.setDrawColor(30, 41, 59)
    doc.setLineWidth(0.3)
    doc.line(30, 140, W - 30, 140)

    // ── Rodapé: 3 colunas ─────────────────────────────────────────
    const col1 = 60, col2 = W / 2, col3 = W - 60

    // Coluna 1 — Instrutor
    doc.setFontSize(9)
    doc.setTextColor(100, 116, 139)
    doc.text('INSTRUTOR', col1, 150, { align: 'center' })
    doc.setDrawColor(99, 102, 241)
    doc.setLineWidth(0.4)
    doc.line(col1 - 28, 153, col1 + 28, 153)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(203, 213, 225)
    doc.text(cert.instructor, col1, 159, { align: 'center' })

    // Coluna 2 — Data
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 116, 139)
    doc.text('DATA DE EMISSÃO', col2, 150, { align: 'center' })
    doc.setDrawColor(168, 85, 247)
    doc.line(col2 - 28, 153, col2 + 28, 153)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(203, 213, 225)
    doc.text(new Date(cert.issuedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }), col2, 159, { align: 'center' })

    // Coluna 3 — Credencial
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 116, 139)
    doc.text('CÓDIGO DE VERIFICAÇÃO', col3, 150, { align: 'center' })
    doc.setDrawColor(250, 204, 21)
    doc.line(col3 - 28, 153, col3 + 28, 153)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(203, 213, 225)
    doc.text(cert.credentialId, col3, 159, { align: 'center' })

    // ── Rodapé final ──────────────────────────────────────────────
    doc.setFontSize(7)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(51, 65, 85)
    doc.text('Este certificado é válido e pode ser verificado em kealearning.com/verificar', W / 2, H - 10, { align: 'center' })

    // ── Download ──────────────────────────────────────────────────
    const filename = `certificado-${cert.courseTitle.toLowerCase().replace(/\s+/g, '-')}.pdf`
    doc.save(filename)
  }

  return { download }
}
