"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  Stethoscope,
  Activity,
  User,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useApp } from "@/lib/app-context"
import { CalendarEvent, specialists } from "@/lib/data"
import { cn } from "@/lib/utils"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export function CalendarSection() {
  const { calendarEvents, addCalendarEvent } = useApp()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [viewMode, setViewMode] = useState<"month" | "week">("month")
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [eventDetailsOpen, setEventDetailsOpen] = useState(false)
  const [addEventOpen, setAddEventOpen] = useState(false)
  const [selectedDateForAdd, setSelectedDateForAdd] = useState<string>("")
  const [newEvent, setNewEvent] = useState({
    title: "",
    type: "activity" as "therapy" | "session" | "activity",
    time: "10:00",
    specialistId: "",
  })

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()

    const days: (number | null)[] = []
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i)
    }
    return days
  }

  const getWeekDays = (date: Date) => {
    const startOfWeek = new Date(date)
    startOfWeek.setDate(date.getDate() - date.getDay())
    const days: Date[] = []
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      days.push(day)
    }
    return days
  }

  const getEventsForDate = (dateStr: string) => {
    return calendarEvents.filter((event) => event.date === dateStr)
  }

  const formatDateStr = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  const navigateMonth = (direction: number) => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1)
    )
  }

  const navigateWeek = (direction: number) => {
    const newDate = new Date(currentDate)
    newDate.setDate(currentDate.getDate() + direction * 7)
    setCurrentDate(newDate)
  }

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "therapy":
        return <Stethoscope className="h-3 w-3" />
      case "session":
        return <User className="h-3 w-3" />
      case "activity":
        return <Activity className="h-3 w-3" />
      default:
        return null
    }
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "therapy":
        return "bg-primary text-primary-foreground"
      case "session":
        return "bg-secondary text-secondary-foreground"
      case "activity":
        return "bg-success text-success-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleAddEvent = () => {
    if (newEvent.title && selectedDateForAdd) {
      addCalendarEvent({
        title: newEvent.title,
        date: selectedDateForAdd,
        type: newEvent.type,
        time: newEvent.time,
        specialistId: newEvent.specialistId || undefined,
      })
      setAddEventOpen(false)
      setNewEvent({
        title: "",
        type: "activity",
        time: "10:00",
        specialistId: "",
      })
    }
  }

  const days = getDaysInMonth(currentDate)
  const weekDays = getWeekDays(currentDate)

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Calendar</CardTitle>
            <div className="flex items-center gap-2">
              <Select
                value={viewMode}
                onValueChange={(v) => setViewMode(v as "month" | "week")}
              >
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">Monthly</SelectItem>
                  <SelectItem value="week">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                viewMode === "month" ? navigateMonth(-1) : navigateWeek(-1)
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="font-semibold">
              {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                viewMode === "month" ? navigateMonth(1) : navigateWeek(1)
              }
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === "month" ? (
            <div className="grid grid-cols-7 gap-1">
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="p-2 text-center text-sm font-medium text-muted-foreground"
                >
                  {day}
                </div>
              ))}
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="p-2 min-h-[80px]" />
                }
                const dateStr = formatDateStr(
                  currentDate.getFullYear(),
                  currentDate.getMonth(),
                  day
                )
                const dayEvents = getEventsForDate(dateStr)
                const isToday =
                  new Date().toDateString() ===
                  new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    day
                  ).toDateString()

                return (
                  <div
                    key={day}
                    className={cn(
                      "p-2 min-h-[80px] border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors",
                      isToday && "bg-primary/10 border-primary"
                    )}
                    onClick={() => {
                      if (dayEvents.length === 0) {
                        setSelectedDateForAdd(dateStr)
                        setAddEventOpen(true)
                      }
                    }}
                  >
                    <div
                      className={cn(
                        "text-sm font-medium mb-1",
                        isToday && "text-primary"
                      )}
                    >
                      {day}
                    </div>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map((event) => (
                        <div
                          key={event.id}
                          className={cn(
                            "text-xs p-1 rounded truncate cursor-pointer",
                            getEventTypeColor(event.type)
                          )}
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedEvent(event)
                            setEventDetailsOpen(true)
                          }}
                        >
                          {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-muted-foreground">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((date) => {
                  const dateStr = formatDateStr(
                    date.getFullYear(),
                    date.getMonth(),
                    date.getDate()
                  )
                  const dayEvents = getEventsForDate(dateStr)
                  const isToday =
                    new Date().toDateString() === date.toDateString()

                  return (
                    <div
                      key={dateStr}
                      className={cn(
                        "p-3 border rounded-lg min-h-[120px] cursor-pointer hover:bg-muted/50 transition-colors",
                        isToday && "bg-primary/10 border-primary"
                      )}
                      onClick={() => {
                        if (dayEvents.length === 0) {
                          setSelectedDateForAdd(dateStr)
                          setAddEventOpen(true)
                        }
                      }}
                    >
                      <div className="text-center mb-2">
                        <div className="text-xs text-muted-foreground">
                          {DAYS[date.getDay()]}
                        </div>
                        <div
                          className={cn(
                            "text-lg font-semibold",
                            isToday && "text-primary"
                          )}
                        >
                          {date.getDate()}
                        </div>
                      </div>
                      <div className="space-y-1">
                        {dayEvents.map((event) => (
                          <div
                            key={event.id}
                            className={cn(
                              "text-xs p-1.5 rounded cursor-pointer",
                              getEventTypeColor(event.type)
                            )}
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedEvent(event)
                              setEventDetailsOpen(true)
                            }}
                          >
                            <div className="font-medium truncate">
                              {event.title}
                            </div>
                            <div className="flex items-center gap-1 mt-0.5 opacity-80">
                              <Clock className="h-2.5 w-2.5" />
                              {event.time}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-primary-foreground">
                Therapy
              </Badge>
              <Badge className="bg-secondary text-secondary-foreground">
                Session
              </Badge>
              <Badge className="bg-success text-success-foreground">
                Activity
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Event Details Dialog */}
      <Dialog open={eventDetailsOpen} onOpenChange={setEventDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedEvent && getEventTypeIcon(selectedEvent.type)}
              {selectedEvent?.title}
            </DialogTitle>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-4">
              <Badge className={getEventTypeColor(selectedEvent.type)}>
                {selectedEvent.type}
              </Badge>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">
                    {new Date(selectedEvent.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{selectedEvent.time}</p>
                </div>
              </div>
              {selectedEvent.specialistId && (
                <div>
                  <p className="text-sm text-muted-foreground">Specialist</p>
                  <p className="font-medium">
                    {
                      specialists.find((s) => s.id === selectedEvent.specialistId)
                        ?.name
                    }
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEventDetailsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Event Dialog */}
      <Dialog open={addEventOpen} onOpenChange={setAddEventOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add Activity
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Date</label>
              <Input value={selectedDateForAdd} disabled className="mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Title</label>
              <Input
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                placeholder="Enter activity name"
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Type</label>
              <Select
                value={newEvent.type}
                onValueChange={(v) =>
                  setNewEvent({
                    ...newEvent,
                    type: v as "therapy" | "session" | "activity",
                  })
                }
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="therapy">Therapy</SelectItem>
                  <SelectItem value="session">Session</SelectItem>
                  <SelectItem value="activity">Activity</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Time</label>
              <Input
                type="time"
                value={newEvent.time}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, time: e.target.value })
                }
                className="mt-1"
              />
            </div>
            {(newEvent.type === "therapy" || newEvent.type === "session") && (
              <div>
                <label className="text-sm font-medium">Specialist</label>
                <Select
                  value={newEvent.specialistId}
                  onValueChange={(v) =>
                    setNewEvent({ ...newEvent, specialistId: v })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select specialist" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialists.map((specialist) => (
                      <SelectItem key={specialist.id} value={specialist.id}>
                        {specialist.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddEventOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddEvent} disabled={!newEvent.title}>
              Add Activity
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
