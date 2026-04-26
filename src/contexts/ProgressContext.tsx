import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { mockCourses } from '../data/mock'
import type { Course, HistoryEntry } from '../types'

interface ProgressContextType {
  courses: Course[]
  history: HistoryEntry[]
  completedLessons: Record<string, boolean>
  markLesson: (courseId: string, lessonId: string, lessonTitle: string) => void
  isLessonDone: (lessonId: string) => boolean
}

const ProgressContext = createContext<ProgressContextType | null>(null)
const STORAGE_KEY = 'kea_progress'

function load(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') } catch { return {} }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedLessons, setCompleted] = useState<Record<string, boolean>>(load)
  const [history, setHistory] = useState<HistoryEntry[]>([])

  const courses: Course[] = mockCourses.map(course => {
    const allLessons = course.modules.flatMap(m => m.lessons)
    const done = allLessons.filter(l => completedLessons[l.id]).length
    const progress = allLessons.length > 0 ? Math.round((done / allLessons.length) * 100) : 0
    const status = progress === 100 ? 'completed' : done > 0 ? 'in_progress' : course.status === 'completed' ? 'completed' : 'not_started'
    return { ...course, completedLessons: done, totalLessons: allLessons.length, progress, status }
  })

  const markLesson = useCallback((courseId: string, lessonId: string, lessonTitle: string) => {
    setCompleted(prev => {
      if (prev[lessonId]) return prev
      const next = { ...prev, [lessonId]: true }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    const course = courses.find(c => c.id === courseId)
    if (!course) return
    const allLessons = course.modules.flatMap(m => m.lessons)
    const doneSoFar = allLessons.filter(l => completedLessons[l.id] || l.id === lessonId).length
    const newProgress = Math.round((doneSoFar / allLessons.length) * 100)
    const entry: HistoryEntry = {
      id: `h-${Date.now()}`, courseId, courseTitle: course.title,
      action: newProgress === 100 ? 'Curso concluído! 🎉' : `Aula concluída: ${lessonTitle}`,
      date: new Date().toISOString().split('T')[0], progress: newProgress,
    }
    setHistory(prev => [entry, ...prev])
  }, [completedLessons, courses])

  const isLessonDone = useCallback((lessonId: string) => !!completedLessons[lessonId], [completedLessons])

  return (
    <ProgressContext.Provider value={{ courses, history, completedLessons, markLesson, isLessonDone }}>
      {children}
    </ProgressContext.Provider>
  )
}

export const useProgress = () => {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
