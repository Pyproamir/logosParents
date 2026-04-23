"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"
import {
  appointments as initialAppointments,
  events as initialEvents,
  courses as initialCourses,
  recommendations as initialRecommendations,
  calendarEvents as initialCalendarEvents,
  notifications as initialNotifications,
  payments as initialPayments,
  messages as initialMessages,
  currentUser as initialUser,
  specialists,
  type Appointment,
  type Event,
  type Course,
  type Recommendation,
  type CalendarEvent,
  type Notification,
  type Payment,
  type Message,
  type User,
} from "./data"

interface AppState {
  appointments: Appointment[]
  events: Event[]
  courses: Course[]
  recommendations: Recommendation[]
  calendarEvents: CalendarEvent[]
  notifications: Notification[]
  payments: Payment[]
  messages: Message[]
  user: User
  selectedCourse: Course | null
  selectedSpecialist: typeof specialists[0] | null
}

interface AppContextType extends AppState {
  // Appointment actions
  cancelAppointment: (id: string) => void
  rescheduleAppointment: (id: string, newDate: string, newTime: string) => void
  
  // Event actions
  registerForEvent: (id: string) => void
  unregisterFromEvent: (id: string) => void
  
  // Course actions
  saveCourse: (id: string) => void
  unsaveCourse: (id: string) => void
  completeLesson: (courseId: string, lessonId: string) => void
  setSelectedCourse: (course: Course | null) => void
  
  // Recommendation actions
  saveRecommendation: (id: string) => void
  completeRecommendation: (id: string) => void
  
  // Calendar actions
  addCalendarEvent: (event: Omit<CalendarEvent, "id">) => void
  
  // Notification actions
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  
  // Payment actions
  payBill: (id: string) => void
  
  // Message actions
  sendMessage: (specialistId: string, content: string) => void
  setSelectedSpecialist: (specialist: typeof specialists[0] | null) => void
  
  // User actions
  updateUserProfile: (updates: Partial<User>) => void
  updateUserSettings: (settings: Partial<User["settings"]>) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments)
  const [events, setEvents] = useState<Event[]>(initialEvents)
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [recommendations, setRecommendations] = useState<Recommendation[]>(initialRecommendations)
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(initialCalendarEvents)
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [payments, setPayments] = useState<Payment[]>(initialPayments)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [user, setUser] = useState<User>(initialUser)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [selectedSpecialist, setSelectedSpecialist] = useState<typeof specialists[0] | null>(null)

  const cancelAppointment = (id: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: "cancelled" } : apt))
    )
  }

  const rescheduleAppointment = (id: string, newDate: string, newTime: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, date: newDate, time: newTime } : apt))
    )
  }

  const registerForEvent = (id: string) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, registered: true } : event))
    )
  }

  const unregisterFromEvent = (id: string) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? { ...event, registered: false } : event))
    )
  }

  const saveCourse = (id: string) => {
    setCourses((prev) =>
      prev.map((course) => (course.id === id ? { ...course, saved: true } : course))
    )
  }

  const unsaveCourse = (id: string) => {
    setCourses((prev) =>
      prev.map((course) => (course.id === id ? { ...course, saved: false } : course))
    )
  }

  const completeLesson = (courseId: string, lessonId: string) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id === courseId) {
          const updatedLessons = course.lessons.map((lesson) =>
            lesson.id === lessonId ? { ...lesson, completed: true } : lesson
          )
          const completedCount = updatedLessons.filter((l) => l.completed).length
          const progress = Math.round((completedCount / updatedLessons.length) * 100)
          return { ...course, lessons: updatedLessons, progress }
        }
        return course
      })
    )
    // Also update selectedCourse if it's the same course
    if (selectedCourse?.id === courseId) {
      setSelectedCourse((prev) => {
        if (!prev) return null
        const updatedLessons = prev.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, completed: true } : lesson
        )
        const completedCount = updatedLessons.filter((l) => l.completed).length
        const progress = Math.round((completedCount / updatedLessons.length) * 100)
        return { ...prev, lessons: updatedLessons, progress }
      })
    }
  }

  const saveRecommendation = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, saved: !rec.saved } : rec))
    )
  }

  const completeRecommendation = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, completed: !rec.completed } : rec))
    )
  }

  const addCalendarEvent = (event: Omit<CalendarEvent, "id">) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: Date.now().toString(),
    }
    setCalendarEvents((prev) => [...prev, newEvent])
  }

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    )
  }

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const payBill = (id: string) => {
    setPayments((prev) =>
      prev.map((payment) => (payment.id === id ? { ...payment, status: "paid" } : payment))
    )
  }

  const sendMessage = (specialistId: string, content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      specialistId,
      content,
      sender: "user",
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const updateUserProfile = (updates: Partial<User>) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const updateUserSettings = (settings: Partial<User["settings"]>) => {
    setUser((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }))
  }

  return (
    <AppContext.Provider
      value={{
        appointments,
        events,
        courses,
        recommendations,
        calendarEvents,
        notifications,
        payments,
        messages,
        user,
        selectedCourse,
        selectedSpecialist,
        cancelAppointment,
        rescheduleAppointment,
        registerForEvent,
        unregisterFromEvent,
        saveCourse,
        unsaveCourse,
        completeLesson,
        setSelectedCourse,
        saveRecommendation,
        completeRecommendation,
        addCalendarEvent,
        markNotificationRead,
        markAllNotificationsRead,
        payBill,
        sendMessage,
        setSelectedSpecialist,
        updateUserProfile,
        updateUserSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
