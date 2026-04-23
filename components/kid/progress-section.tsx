"use client"

import { useState } from "react"
import {
  TrendingUp,
  FileText,
  Download,
  BarChart3,
  MessageCircle,
  Users,
  Brain,
  BookOpen,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useApp } from "@/lib/app-context"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

const progressCategories = [
  {
    key: "communication" as const,
    label: "Communication",
    icon: MessageCircle,
    color: "bg-chart-1",
  },
  {
    key: "socialSkills" as const,
    label: "Social Skills",
    icon: Users,
    color: "bg-chart-2",
  },
  {
    key: "behavior" as const,
    label: "Behavior",
    icon: Brain,
    color: "bg-chart-3",
  },
  {
    key: "learning" as const,
    label: "Learning",
    icon: BookOpen,
    color: "bg-chart-4",
  },
]

// Mock historical data for comparison
const historicalData = [
  { month: "Jan", communication: 45, socialSkills: 35, behavior: 60, learning: 40 },
  { month: "Feb", communication: 52, socialSkills: 40, behavior: 65, learning: 48 },
  { month: "Mar", communication: 58, socialSkills: 48, behavior: 72, learning: 55 },
  { month: "Apr", communication: 72, socialSkills: 58, behavior: 85, learning: 68 },
]

const lastMonthData = {
  communication: 58,
  socialSkills: 48,
  behavior: 72,
  learning: 55,
}

export function ProgressSection() {
  const { user } = useApp()
  const [fullReportOpen, setFullReportOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [downloadStarted, setDownloadStarted] = useState(false)

  const progress = user.child.progress

  const handleDownloadPDF = () => {
    setDownloadStarted(true)
    setTimeout(() => {
      setDownloadStarted(false)
    }, 2000)
  }

  const chartData = progressCategories.map((cat) => ({
    name: cat.label,
    current: progress[cat.key],
    lastMonth: lastMonthData[cat.key],
  }))

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Progress Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {progressCategories.map((category) => {
              const Icon = category.icon
              const value = progress[category.key]
              const lastMonthValue = lastMonthData[category.key]
              const change = value - lastMonthValue

              return (
                <div key={category.key} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-1.5 rounded ${category.color} text-white`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{category.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold">{value}%</span>
                      {change !== 0 && (
                        <span
                          className={`text-xs ${
                            change > 0 ? "text-success" : "text-destructive"
                          }`}
                        >
                          {change > 0 ? "+" : ""}
                          {change}%
                        </span>
                      )}
                    </div>
                  </div>
                  <Progress value={value} className="h-2" />
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t">
            <Button onClick={() => setFullReportOpen(true)}>
              <FileText className="h-4 w-4 mr-2" />
              See Full Report
            </Button>
            <Button variant="outline" onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              {downloadStarted ? "Downloading..." : "Download PDF"}
            </Button>
            <Button variant="outline" onClick={() => setCompareOpen(true)}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Compare Last Month
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Full Report Dialog */}
      <Dialog open={fullReportOpen} onOpenChange={setFullReportOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Full Progress Report</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-4">Progress Over Time</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="communication"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                      name="Communication"
                    />
                    <Line
                      type="monotone"
                      dataKey="socialSkills"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      name="Social Skills"
                    />
                    <Line
                      type="monotone"
                      dataKey="behavior"
                      stroke="hsl(var(--chart-3))"
                      strokeWidth={2}
                      name="Behavior"
                    />
                    <Line
                      type="monotone"
                      dataKey="learning"
                      stroke="hsl(var(--chart-4))"
                      strokeWidth={2}
                      name="Learning"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {progressCategories.map((category) => {
                const value = progress[category.key]
                const Icon = category.icon
                return (
                  <Card key={category.key}>
                    <CardContent className="p-4 text-center">
                      <div
                        className={`p-2 rounded-full ${category.color} text-white w-fit mx-auto mb-2`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="text-2xl font-bold">{value}%</p>
                      <p className="text-sm text-muted-foreground">
                        {category.label}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFullReportOpen(false)}>
              Close
            </Button>
            <Button onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Compare Dialog */}
      <Dialog open={compareOpen} onOpenChange={setCompareOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Compare with Last Month</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar
                    dataKey="lastMonth"
                    fill="hsl(var(--muted-foreground))"
                    name="Last Month"
                  />
                  <Bar
                    dataKey="current"
                    fill="hsl(var(--primary))"
                    name="Current"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {progressCategories.map((category) => {
                const current = progress[category.key]
                const last = lastMonthData[category.key]
                const change = current - last
                return (
                  <div
                    key={category.key}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <span className="font-medium">{category.label}</span>
                    <div className="text-right">
                      <span className="text-lg font-bold">{current}%</span>
                      <span
                        className={`text-sm ml-2 ${
                          change > 0 ? "text-success" : "text-destructive"
                        }`}
                      >
                        {change > 0 ? "+" : ""}
                        {change}%
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCompareOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
