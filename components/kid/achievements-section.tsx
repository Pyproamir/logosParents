"use client"

import { useState } from "react"
import { Award, MessageCircle, Flame, Heart, Trophy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"
import { Achievement } from "@/lib/data"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ReactNode> = {
  "message-circle": <MessageCircle className="h-6 w-6" />,
  award: <Award className="h-6 w-6" />,
  flame: <Flame className="h-6 w-6" />,
  heart: <Heart className="h-6 w-6" />,
  trophy: <Trophy className="h-6 w-6" />,
}

const colorMap: Record<string, string> = {
  "message-circle": "bg-chart-1 text-white",
  award: "bg-chart-4 text-white",
  flame: "bg-destructive text-white",
  heart: "bg-chart-5 text-white",
  trophy: "bg-primary text-primary-foreground",
}

export function AchievementsSection() {
  const { user } = useApp()
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(
    null
  )
  const [detailsOpen, setDetailsOpen] = useState(false)

  const achievements = user.child.achievements

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="flex flex-col items-center p-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 cursor-pointer transition-colors"
                onClick={() => {
                  setSelectedAchievement(achievement)
                  setDetailsOpen(true)
                }}
              >
                <div
                  className={cn(
                    "p-3 rounded-full",
                    colorMap[achievement.icon] || "bg-primary text-primary-foreground"
                  )}
                >
                  {iconMap[achievement.icon] || <Award className="h-6 w-6" />}
                </div>
                <h4 className="font-medium text-sm mt-2 text-center">
                  {achievement.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDate(achievement.earnedDate)}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievement Details Dialog */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Achievement Unlocked!</DialogTitle>
          </DialogHeader>
          {selectedAchievement && (
            <div className="flex flex-col items-center text-center py-4">
              <div
                className={cn(
                  "p-6 rounded-full mb-4",
                  colorMap[selectedAchievement.icon] ||
                    "bg-primary text-primary-foreground"
                )}
              >
                {iconMap[selectedAchievement.icon] || (
                  <Award className="h-12 w-12" />
                )}
              </div>
              <h3 className="text-xl font-bold">{selectedAchievement.title}</h3>
              <p className="text-muted-foreground mt-2">
                {selectedAchievement.description}
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                Earned on {formatDate(selectedAchievement.earnedDate)}
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetailsOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
