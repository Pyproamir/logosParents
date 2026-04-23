"use client"

import { useState } from "react"
import { Lightbulb, Bookmark, Check, HelpCircle } from "lucide-react"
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
import { useApp } from "@/lib/app-context"
import { Recommendation } from "@/lib/data"
import { cn } from "@/lib/utils"

const whyExplanations: Record<string, string> = {
  "1": "Eye contact is a fundamental social skill that helps children with autism connect with others. Regular practice in low-pressure situations like meal times can gradually improve this skill without causing stress.",
  "2": "Sensory activities help regulate the nervous system and improve focus. Morning sensory play sets a positive tone for the day and can reduce sensory-seeking behaviors later.",
  "3": "Repetition is key to language development. By incorporating speech practice into daily routines, children naturally learn to associate words with actions and objects.",
  "4": "Social stories help children understand social situations and expected behaviors. Reading them before bed allows time for processing and can improve social understanding over time.",
}

export function RecommendationsSection() {
  const { recommendations, saveRecommendation, completeRecommendation } = useApp()
  const [selectedRec, setSelectedRec] = useState<Recommendation | null>(null)
  const [whyOpen, setWhyOpen] = useState(false)

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case "communication":
        return "bg-chart-1/20 text-chart-1 border-chart-1/30"
      case "sensory":
        return "bg-chart-2/20 text-chart-2 border-chart-2/30"
      case "speech":
        return "bg-chart-3/20 text-chart-3 border-chart-3/30"
      case "social skills":
        return "bg-chart-4/20 text-chart-4 border-chart-4/30"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className={cn(
                "p-3 rounded-lg border transition-colors",
                rec.completed
                  ? "bg-success/10 border-success/30"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              )}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4
                  className={cn(
                    "font-medium text-sm",
                    rec.completed && "line-through text-muted-foreground"
                  )}
                >
                  {rec.title}
                </h4>
                <Badge
                  variant="outline"
                  className={cn("text-xs shrink-0", getCategoryColor(rec.category))}
                >
                  {rec.category}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                {rec.description}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={rec.saved ? "secondary" : "outline"}
                  className="h-7 text-xs"
                  onClick={() => saveRecommendation(rec.id)}
                >
                  <Bookmark
                    className={cn(
                      "h-3 w-3 mr-1",
                      rec.saved && "fill-current"
                    )}
                  />
                  {rec.saved ? "Saved" : "Save"}
                </Button>
                <Button
                  size="sm"
                  variant={rec.completed ? "default" : "outline"}
                  className={cn(
                    "h-7 text-xs",
                    rec.completed && "bg-success hover:bg-success/90 text-success-foreground"
                  )}
                  onClick={() => completeRecommendation(rec.id)}
                >
                  <Check className="h-3 w-3 mr-1" />
                  {rec.completed ? "Completed" : "Mark Complete"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs"
                  onClick={() => {
                    setSelectedRec(rec)
                    setWhyOpen(true)
                  }}
                >
                  <HelpCircle className="h-3 w-3 mr-1" />
                  Why
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Why Dialog */}
      <Dialog open={whyOpen} onOpenChange={setWhyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" />
              Why This Recommendation?
            </DialogTitle>
          </DialogHeader>
          {selectedRec && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold">{selectedRec.title}</h4>
                <Badge
                  variant="outline"
                  className={cn("mt-2", getCategoryColor(selectedRec.category))}
                >
                  {selectedRec.category}
                </Badge>
              </div>
              <p className="text-muted-foreground">
                {whyExplanations[selectedRec.id] ||
                  "This activity is recommended by specialists to support your child's development in this area."}
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setWhyOpen(false)}>
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
