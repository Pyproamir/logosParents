"use client"

import { useState } from "react"
import Image from "next/image"
import {
  GraduationCap,
  Clock,
  User,
  Bookmark,
  Play,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Download,
  Share2,
  Award,
} from "lucide-react"
import { MainLayout } from "@/components/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useApp } from "@/lib/app-context"
import { Course, Lesson } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function CoursesPage() {
  const { courses, saveCourse, unsaveCourse, completeLesson, setSelectedCourse } =
    useApp()
  const [activeCourse, setActiveCourse] = useState<Course | null>(null)
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null)
  const [certificateOpen, setCertificateOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [shareSuccess, setShareSuccess] = useState(false)

  const handleOpenCourse = (course: Course) => {
    setActiveCourse(course)
    setSelectedCourse(course)
    const firstIncomplete = course.lessons.find((l) => !l.completed)
    setActiveLesson(firstIncomplete || course.lessons[0])
  }

  const handleCloseCourse = () => {
    setActiveCourse(null)
    setActiveLesson(null)
    setSelectedCourse(null)
  }

  const handleCompleteLesson = () => {
    if (activeCourse && activeLesson) {
      completeLesson(activeCourse.id, activeLesson.id)
      // Update local state
      const updatedLessons = activeCourse.lessons.map((l) =>
        l.id === activeLesson.id ? { ...l, completed: true } : l
      )
      const completedCount = updatedLessons.filter((l) => l.completed).length
      const newProgress = Math.round((completedCount / updatedLessons.length) * 100)
      setActiveCourse({
        ...activeCourse,
        lessons: updatedLessons,
        progress: newProgress,
      })
      setActiveLesson({ ...activeLesson, completed: true })
    }
  }

  const handleNextLesson = () => {
    if (activeCourse && activeLesson) {
      const currentIndex = activeCourse.lessons.findIndex(
        (l) => l.id === activeLesson.id
      )
      if (currentIndex < activeCourse.lessons.length - 1) {
        setActiveLesson(activeCourse.lessons[currentIndex + 1])
      }
    }
  }

  const handlePrevLesson = () => {
    if (activeCourse && activeLesson) {
      const currentIndex = activeCourse.lessons.findIndex(
        (l) => l.id === activeLesson.id
      )
      if (currentIndex > 0) {
        setActiveLesson(activeCourse.lessons[currentIndex - 1])
      }
    }
  }

  const handleShare = () => {
    setShareSuccess(true)
    setTimeout(() => {
      setShareSuccess(false)
      setShareOpen(false)
    }, 2000)
  }

  const getCurrentLessonIndex = () => {
    if (!activeCourse || !activeLesson) return 0
    return activeCourse.lessons.findIndex((l) => l.id === activeLesson.id)
  }

  if (activeCourse && activeLesson) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          {/* Course Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" onClick={handleCloseCourse}>
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Courses
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Video Player */}
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted relative flex items-center justify-center">
                  <div className="text-center">
                    <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <Play className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-muted-foreground">
                      Video: {activeLesson.title}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Duration: {activeLesson.duration}
                    </p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-bold">{activeLesson.title}</h2>
                      <p className="text-muted-foreground mt-1">
                        {activeLesson.description}
                      </p>
                    </div>
                    {activeLesson.completed && (
                      <Badge className="bg-success text-success-foreground">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 mt-6">
                    <Button onClick={handleCompleteLesson} disabled={activeLesson.completed}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {activeLesson.completed ? "Completed" : "Mark Completed"}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handlePrevLesson}
                      disabled={getCurrentLessonIndex() === 0}
                    >
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleNextLesson}
                      disabled={
                        getCurrentLessonIndex() === activeCourse.lessons.length - 1
                      }
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                    <Button variant="ghost">
                      <Download className="h-4 w-4 mr-2" />
                      Download Notes
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Course Info */}
              <Card>
                <CardHeader>
                  <CardTitle>{activeCourse.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{activeCourse.description}</p>
                  <div className="flex items-center gap-6 mt-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{activeCourse.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{activeCourse.duration}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Lesson List */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Course Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      {activeCourse.lessons.filter((l) => l.completed).length} of{" "}
                      {activeCourse.lessons.length} lessons
                    </span>
                    <span className="font-bold">{activeCourse.progress}%</span>
                  </div>
                  <Progress value={activeCourse.progress} className="h-2" />

                  {activeCourse.progress === 100 && (
                    <div className="mt-4 space-y-2">
                      <Button
                        className="w-full bg-success hover:bg-success/90 text-success-foreground"
                        onClick={() => setCertificateOpen(true)}
                      >
                        <Award className="h-4 w-4 mr-2" />
                        Claim Certificate
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => setShareOpen(true)}
                      >
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Achievement
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Lessons</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {activeCourse.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors",
                        activeLesson.id === lesson.id
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-muted"
                      )}
                      onClick={() => setActiveLesson(lesson)}
                    >
                      <div
                        className={cn(
                          "h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0",
                          lesson.completed
                            ? "bg-success text-success-foreground"
                            : activeLesson.id === lesson.id
                            ? "bg-primary-foreground text-primary"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {lesson.completed ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            "text-sm font-medium truncate",
                            activeLesson.id !== lesson.id && "text-foreground"
                          )}
                        >
                          {lesson.title}
                        </p>
                        <p
                          className={cn(
                            "text-xs",
                            activeLesson.id === lesson.id
                              ? "text-primary-foreground/80"
                              : "text-muted-foreground"
                          )}
                        >
                          {lesson.duration}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Certificate Dialog */}
        <Dialog open={certificateOpen} onOpenChange={setCertificateOpen}>
          <DialogContent className="text-center">
            <DialogHeader>
              <DialogTitle>Congratulations!</DialogTitle>
            </DialogHeader>
            <div className="py-8">
              <div className="h-24 w-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <Award className="h-12 w-12 text-success" />
              </div>
              <h3 className="text-xl font-bold">Certificate of Completion</h3>
              <p className="text-muted-foreground mt-2">
                You have successfully completed
              </p>
              <p className="font-semibold mt-1">{activeCourse.title}</p>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button onClick={() => setCertificateOpen(false)}>
                <Download className="h-4 w-4 mr-2" />
                Download Certificate
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Share Dialog */}
        <Dialog open={shareOpen} onOpenChange={setShareOpen}>
          <DialogContent className="text-center">
            <DialogHeader>
              <DialogTitle>Share Your Achievement</DialogTitle>
            </DialogHeader>
            {shareSuccess ? (
              <div className="py-8">
                <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <p className="font-medium">Shared successfully!</p>
              </div>
            ) : (
              <div className="py-4">
                <p className="text-muted-foreground mb-6">
                  Share your completion of &quot;{activeCourse.title}&quot; with your
                  network!
                </p>
                <div className="flex justify-center gap-4">
                  <Button onClick={handleShare}>Share on LinkedIn</Button>
                  <Button variant="outline" onClick={handleShare}>
                    Copy Link
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Learning Center</h1>
          <p className="text-muted-foreground mt-1">
            Explore courses designed to help you support your child&apos;s development.
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-video">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
                {course.progress === 100 && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-success text-success-foreground">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Completed
                    </Badge>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold line-clamp-2 mb-2">{course.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {course.instructor}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </span>
                </div>

                {course.progress > 0 && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-1.5" />
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => handleOpenCourse(course)}
                  >
                    {course.progress > 0 && course.progress < 100
                      ? "Continue"
                      : "Open Course"}
                  </Button>
                  <Button
                    size="sm"
                    variant={course.saved ? "secondary" : "outline"}
                    onClick={() =>
                      course.saved ? unsaveCourse(course.id) : saveCourse(course.id)
                    }
                  >
                    <Bookmark
                      className={cn("h-4 w-4", course.saved && "fill-current")}
                    />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
