"use client"

import Link from "next/link"
import { TrendingUp, Calendar, BookOpen, CreditCard } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useApp } from "@/lib/app-context"

export function QuickStatsSection() {
  const { user, appointments, courses, payments } = useApp()

  const stats = [
    {
      label: "Child Progress",
      value: `${Math.round(
        (user.child.progress.communication +
          user.child.progress.socialSkills +
          user.child.progress.behavior +
          user.child.progress.learning) /
          4
      )}%`,
      icon: TrendingUp,
      color: "bg-success text-success-foreground",
      href: "/kid",
    },
    {
      label: "This Month Appointments",
      value: appointments.filter((a) => a.status === "upcoming").length.toString(),
      icon: Calendar,
      color: "bg-secondary text-secondary-foreground",
      href: "/kid",
    },
    {
      label: "New Lessons Available",
      value: courses
        .flatMap((c) => c.lessons)
        .filter((l) => !l.completed)
        .length.toString(),
      icon: BookOpen,
      color: "bg-accent text-accent-foreground",
      href: "/courses",
    },
    {
      label: "Pending Payments",
      value: `$${payments
        .filter((p) => p.status === "pending")
        .reduce((acc, p) => acc + p.amount, 0)}`,
      icon: CreditCard,
      color: "bg-warning text-warning-foreground",
      href: "/profile",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Link key={index} href={stat.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div
                    className={`p-2 rounded-lg ${stat.color} group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
