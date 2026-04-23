"use client"

import { MainLayout } from "@/components/main-layout"
import { AppointmentsSection } from "@/components/home/appointments-section"
import { EventsSection } from "@/components/home/events-section"
import { SpecialistsSection } from "@/components/home/specialists-section"
import { QuickStatsSection } from "@/components/home/quick-stats-section"

export default function HomePage() {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Welcome Back!</h1>
          <p className="text-muted-foreground mt-1">
            Here&apos;s what&apos;s happening with your child&apos;s progress today.
          </p>
        </div>

        <QuickStatsSection />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <AppointmentsSection />
          <EventsSection />
        </div>

        <SpecialistsSection />
      </div>
    </MainLayout>
  )
}
