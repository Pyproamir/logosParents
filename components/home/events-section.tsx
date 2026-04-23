"use client"

import { useState } from "react"
import { Calendar as CalendarIcon, Clock, MapPin, User, CalendarPlus } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useApp } from "@/lib/app-context"
import { Event } from "@/lib/data"

export function EventsSection() {
  const { events, registerForEvent, unregisterFromEvent } = useApp()
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [calendarAdded, setCalendarAdded] = useState<string[]>([])

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "webinar":
        return "bg-accent text-accent-foreground"
      case "workshop":
        return "bg-success text-success-foreground"
      case "seminar":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleAddToCalendar = (eventId: string) => {
    setCalendarAdded((prev) => [...prev, eventId])
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Autism Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge className={getEventTypeColor(event.type)} variant="secondary">
                    {event.type}
                  </Badge>
                  <h4 className="font-semibold mt-2">{event.title}</h4>
                </div>
                {event.registered && (
                  <Badge variant="outline" className="shrink-0 bg-success/10 text-success border-success">
                    Registered
                  </Badge>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CalendarIcon className="h-3 w-3" />
                  {formatDate(event.date)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {event.time}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {event.speaker}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {event.registered ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => unregisterFromEvent(event.id)}
                  >
                    Unregister
                  </Button>
                ) : (
                  <Button size="sm" onClick={() => registerForEvent(event.id)}>
                    Register
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedEvent(event)
                    setDetailsOpen(true)
                  }}
                >
                  Read More
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={calendarAdded.includes(event.id)}
                  onClick={() => handleAddToCalendar(event.id)}
                >
                  <CalendarPlus className="h-4 w-4 mr-1" />
                  {calendarAdded.includes(event.id) ? "Added" : "Add to Calendar"}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Event Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedEvent?.title}</DialogTitle>
            <DialogDescription>
              <Badge className={getEventTypeColor(selectedEvent?.type || "")}>
                {selectedEvent?.type}
              </Badge>
            </DialogDescription>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-4">
              <p className="text-muted-foreground">{selectedEvent.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{formatDate(selectedEvent.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{selectedEvent.time}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Speaker</p>
                  <p className="font-medium">{selectedEvent.speaker}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {selectedEvent.location}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="flex-col sm:flex-row gap-2">
            {selectedEvent?.registered ? (
              <Button
                variant="outline"
                onClick={() => {
                  unregisterFromEvent(selectedEvent.id)
                  setDetailsOpen(false)
                }}
              >
                Unregister
              </Button>
            ) : (
              <Button
                onClick={() => {
                  if (selectedEvent) {
                    registerForEvent(selectedEvent.id)
                    setDetailsOpen(false)
                  }
                }}
              >
                Register Now
              </Button>
            )}
            <Button variant="outline" onClick={() => setDetailsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
