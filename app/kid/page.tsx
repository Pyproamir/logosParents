"use client"

import { MainLayout } from "@/components/main-layout"
import { CalendarSection } from "@/components/kid/calendar-section"
import { ProgressSection } from "@/components/kid/progress-section"
import { RecommendationsSection } from "@/components/kid/recommendations-section"
import { AchievementsSection } from "@/components/kid/achievements-section"
import { useApp } from "@/lib/app-context"

export default function KidPage() {
  const { user } = useApp()

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            {user.child.name}&apos;s Development
          </h1>
          <p className="text-muted-foreground mt-1">
            Track progress, manage activities, and celebrate achievements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CalendarSection />
            <ProgressSection />
          </div>
          <div className="space-y-8">
            <AchievementsSection />
            <RecommendationsSection />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
