"use client"

import { useState } from "react"
import { Star, Calendar, MessageCircle, Briefcase, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { specialists, Specialist } from "@/lib/data"
import { useApp } from "@/lib/app-context"

export function SpecialistsSection() {
  const { setSelectedSpecialist, sendMessage } = useApp()
  const [selectedSpec, setSelectedSpec] = useState<Specialist | null>(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedTime, setSelectedTime] = useState("10:00")
  const [message, setMessage] = useState("")
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [messageSent, setMessageSent] = useState(false)

  const handleBook = () => {
    setBookingConfirmed(true)
    setTimeout(() => {
      setBookingOpen(false)
      setBookingConfirmed(false)
      setSelectedDate(undefined)
    }, 2000)
  }

  const handleSendMessage = () => {
    if (selectedSpec && message.trim()) {
      sendMessage(selectedSpec.id, message)
      setMessageSent(true)
      setMessage("")
      setTimeout(() => {
        setMessageSent(false)
      }, 2000)
    }
  }

  return (
    <>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Recommended Specialists
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {specialists.map((specialist) => (
              <Card
                key={specialist.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-4">
                  <div className="flex flex-col items-center text-center">
                    <Avatar className="h-20 w-20 mb-3">
                      <AvatarImage src={specialist.photo} alt={specialist.name} />
                      <AvatarFallback>{specialist.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h4 className="font-semibold">{specialist.name}</h4>
                    <p className="text-sm text-muted-foreground">{specialist.role}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      <span className="text-sm font-medium">{specialist.rating}</span>
                    </div>
                    <Badge variant="outline" className="mt-2">
                      <Briefcase className="h-3 w-3 mr-1" />
                      {specialist.experience}
                    </Badge>
                    <div className="flex flex-wrap justify-center gap-2 mt-4">
                      <Button
                        size="sm"
                        onClick={() => {
                          setSelectedSpec(specialist)
                          setBookingOpen(true)
                        }}
                      >
                        Book Now
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedSpec(specialist)
                          setProfileOpen(true)
                        }}
                      >
                        View Profile
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setSelectedSpec(specialist)
                          setSelectedSpecialist(specialist)
                          setChatOpen(true)
                        }}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Profile Dialog */}
      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Specialist Profile</DialogTitle>
          </DialogHeader>
          {selectedSpec && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={selectedSpec.photo} alt={selectedSpec.name} />
                  <AvatarFallback>{selectedSpec.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">{selectedSpec.name}</h3>
                  <p className="text-muted-foreground">{selectedSpec.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-medium">{selectedSpec.rating}</span>
                    <span className="text-muted-foreground">(128 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Experience</p>
                  <p className="font-medium">{selectedSpec.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Specialty</p>
                  <p className="font-medium">{selectedSpec.specialty}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">About</p>
                <p className="text-sm mt-1">
                  {selectedSpec.name} is a highly experienced {selectedSpec.role.toLowerCase()} 
                  specializing in {selectedSpec.specialty.toLowerCase()}. With{" "}
                  {selectedSpec.experience} of experience, they have helped hundreds of families
                  navigate their autism journey with compassion and expertise.
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              onClick={() => {
                setProfileOpen(false)
                setBookingOpen(true)
              }}
            >
              Book Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              Book Appointment with {selectedSpec?.name}
            </DialogTitle>
          </DialogHeader>
          {bookingConfirmed ? (
            <div className="py-8 text-center">
              <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold text-lg">Booking Confirmed!</h3>
              <p className="text-muted-foreground mt-2">
                Your appointment has been scheduled.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={(date) => date < new Date()}
                className="rounded-md border"
              />
              <div>
                <label className="text-sm font-medium">Preferred Time</label>
                <Input
                  type="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            {!bookingConfirmed && (
              <>
                <Button variant="outline" onClick={() => setBookingOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleBook} disabled={!selectedDate}>
                  Confirm Booking
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Chat Dialog */}
      <Dialog open={chatOpen} onOpenChange={setChatOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              {selectedSpec && (
                <>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={selectedSpec.photo} alt={selectedSpec.name} />
                    <AvatarFallback>{selectedSpec.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span>Message {selectedSpec.name}</span>
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          {messageSent ? (
            <div className="py-8 text-center">
              <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-success" />
              </div>
              <h3 className="font-semibold text-lg">Message Sent!</h3>
              <p className="text-muted-foreground mt-2">
                {selectedSpec?.name} will respond shortly.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <Textarea
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
              />
            </div>
          )}
          <DialogFooter>
            {!messageSent && (
              <>
                <Button variant="outline" onClick={() => setChatOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSendMessage} disabled={!message.trim()}>
                  Send Message
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
