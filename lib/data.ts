// Mock Data for LOGOS Application

export interface Specialist {
  id: string
  name: string
  role: string
  photo: string
  rating: number
  experience: string
  specialty: string
}

export interface Appointment {
  id: string
  specialist: Specialist
  date: string
  time: string
  meetingType: "online" | "offline"
  status: "upcoming" | "completed" | "cancelled"
}

export interface Event {
  id: string
  title: string
  type: "seminar" | "webinar" | "workshop"
  date: string
  time: string
  speaker: string
  location: string
  description: string
  registered: boolean
}

export interface Course {
  id: string
  title: string
  thumbnail: string
  instructor: string
  duration: string
  progress: number
  description: string
  lessons: Lesson[]
  saved: boolean
}

export interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  videoUrl: string
  completed: boolean
}

export interface Child {
  id: string
  name: string
  age: number
  progress: {
    communication: number
    socialSkills: number
    behavior: number
    learning: number
  }
  achievements: Achievement[]
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  earnedDate: string
}

export interface Recommendation {
  id: string
  title: string
  description: string
  category: string
  saved: boolean
  completed: boolean
}

export interface CalendarEvent {
  id: string
  title: string
  date: string
  type: "therapy" | "session" | "activity"
  time: string
  specialistId?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "reminder" | "payment" | "message"
  read: boolean
  timestamp: string
}

export interface Payment {
  id: string
  description: string
  amount: number
  status: "pending" | "paid"
  dueDate: string
  invoiceUrl?: string
}

export interface Message {
  id: string
  specialistId: string
  content: string
  sender: "user" | "specialist"
  timestamp: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  subscriptionPlan: string
  child: Child
  settings: {
    notifications: boolean
    darkMode: boolean
    language: string
    reminders: boolean
  }
}

// Mock Specialists
export const specialists: Specialist[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    role: "Speech Therapist",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
    rating: 4.9,
    experience: "12 years",
    specialty: "Communication Disorders",
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    role: "Behavioral Analyst",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
    rating: 4.8,
    experience: "10 years",
    specialty: "Applied Behavior Analysis",
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    role: "Occupational Therapist",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop&crop=face",
    rating: 4.7,
    experience: "8 years",
    specialty: "Sensory Integration",
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    role: "Child Psychologist",
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&h=150&fit=crop&crop=face",
    rating: 4.9,
    experience: "15 years",
    specialty: "Developmental Psychology",
  },
]

// Mock Appointments
export const appointments: Appointment[] = [
  {
    id: "1",
    specialist: specialists[0],
    date: "2026-04-25",
    time: "10:00 AM",
    meetingType: "online",
    status: "upcoming",
  },
  {
    id: "2",
    specialist: specialists[1],
    date: "2026-04-27",
    time: "2:00 PM",
    meetingType: "offline",
    status: "upcoming",
  },
  {
    id: "3",
    specialist: specialists[2],
    date: "2026-04-30",
    time: "11:00 AM",
    meetingType: "online",
    status: "upcoming",
  },
]

// Mock Events
export const events: Event[] = [
  {
    id: "1",
    title: "Understanding Autism: A Parent's Guide",
    type: "webinar",
    date: "2026-05-05",
    time: "7:00 PM",
    speaker: "Dr. Amanda Foster",
    location: "Online - Zoom",
    description: "Learn about the latest research and practical strategies for supporting your child with autism.",
    registered: false,
  },
  {
    id: "2",
    title: "Sensory Processing Workshop",
    type: "workshop",
    date: "2026-05-12",
    time: "10:00 AM",
    speaker: "Dr. Emily Rodriguez",
    location: "LOGOS Center, Room 204",
    description: "Hands-on workshop to help parents create sensory-friendly environments at home.",
    registered: true,
  },
  {
    id: "3",
    title: "Communication Strategies Seminar",
    type: "seminar",
    date: "2026-05-20",
    time: "6:00 PM",
    speaker: "Dr. Sarah Johnson",
    location: "Community Hall",
    description: "Effective communication techniques for non-verbal and verbal children with autism.",
    registered: false,
  },
]

// Mock Courses
export const courses: Course[] = [
  {
    id: "1",
    title: "Introduction to ABA Therapy at Home",
    thumbnail: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop",
    instructor: "Dr. Michael Chen",
    duration: "4 hours",
    progress: 65,
    description: "Learn the fundamentals of Applied Behavior Analysis and how to implement strategies at home.",
    saved: false,
    lessons: [
      {
        id: "1-1",
        title: "What is ABA Therapy?",
        description: "An introduction to Applied Behavior Analysis and its principles.",
        duration: "25 min",
        videoUrl: "https://example.com/video1",
        completed: true,
      },
      {
        id: "1-2",
        title: "Setting Up Your Home Environment",
        description: "Creating an optimal learning environment at home.",
        duration: "30 min",
        videoUrl: "https://example.com/video2",
        completed: true,
      },
      {
        id: "1-3",
        title: "Positive Reinforcement Techniques",
        description: "Understanding and applying positive reinforcement.",
        duration: "35 min",
        videoUrl: "https://example.com/video3",
        completed: true,
      },
      {
        id: "1-4",
        title: "Data Collection Methods",
        description: "How to track progress effectively.",
        duration: "40 min",
        videoUrl: "https://example.com/video4",
        completed: false,
      },
      {
        id: "1-5",
        title: "Managing Challenging Behaviors",
        description: "Strategies for addressing difficult behaviors.",
        duration: "45 min",
        videoUrl: "https://example.com/video5",
        completed: false,
      },
    ],
  },
  {
    id: "2",
    title: "Speech Development Activities",
    thumbnail: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&h=250&fit=crop",
    instructor: "Dr. Sarah Johnson",
    duration: "3 hours",
    progress: 30,
    description: "Fun and effective activities to encourage speech development in children with autism.",
    saved: true,
    lessons: [
      {
        id: "2-1",
        title: "Understanding Speech Delays",
        description: "Common causes and patterns of speech delays.",
        duration: "20 min",
        videoUrl: "https://example.com/video6",
        completed: true,
      },
      {
        id: "2-2",
        title: "Interactive Games for Speech",
        description: "Games that encourage verbal communication.",
        duration: "30 min",
        videoUrl: "https://example.com/video7",
        completed: false,
      },
      {
        id: "2-3",
        title: "Using Visual Aids",
        description: "How visual aids support speech development.",
        duration: "25 min",
        videoUrl: "https://example.com/video8",
        completed: false,
      },
    ],
  },
  {
    id: "3",
    title: "Sensory Activities for Daily Life",
    thumbnail: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=250&fit=crop",
    instructor: "Dr. Emily Rodriguez",
    duration: "2.5 hours",
    progress: 0,
    description: "Incorporate sensory activities into your daily routine to help your child thrive.",
    saved: false,
    lessons: [
      {
        id: "3-1",
        title: "Understanding Sensory Processing",
        description: "What is sensory processing and why it matters.",
        duration: "20 min",
        videoUrl: "https://example.com/video9",
        completed: false,
      },
      {
        id: "3-2",
        title: "Creating a Sensory Diet",
        description: "Designing sensory activities throughout the day.",
        duration: "35 min",
        videoUrl: "https://example.com/video10",
        completed: false,
      },
    ],
  },
  {
    id: "4",
    title: "Social Skills Building",
    thumbnail: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=400&h=250&fit=crop",
    instructor: "Dr. James Wilson",
    duration: "5 hours",
    progress: 100,
    description: "Help your child develop essential social skills through structured activities.",
    saved: true,
    lessons: [
      {
        id: "4-1",
        title: "Foundations of Social Skills",
        description: "Understanding social development in autism.",
        duration: "30 min",
        videoUrl: "https://example.com/video11",
        completed: true,
      },
      {
        id: "4-2",
        title: "Turn-Taking and Sharing",
        description: "Activities to teach turn-taking.",
        duration: "35 min",
        videoUrl: "https://example.com/video12",
        completed: true,
      },
      {
        id: "4-3",
        title: "Reading Social Cues",
        description: "Helping children understand body language.",
        duration: "40 min",
        videoUrl: "https://example.com/video13",
        completed: true,
      },
    ],
  },
]

// Mock Child Data
export const childData: Child = {
  id: "1",
  name: "Alex",
  age: 7,
  progress: {
    communication: 72,
    socialSkills: 58,
    behavior: 85,
    learning: 68,
  },
  achievements: [
    {
      id: "1",
      title: "Communication Star",
      description: "Improved communication skills by 15% this month",
      icon: "message-circle",
      earnedDate: "2026-04-15",
    },
    {
      id: "2",
      title: "10 Lessons Complete",
      description: "Successfully completed 10 therapy lessons",
      icon: "award",
      earnedDate: "2026-04-10",
    },
    {
      id: "3",
      title: "Weekly Streak",
      description: "Attended all sessions for 4 consecutive weeks",
      icon: "flame",
      earnedDate: "2026-04-08",
    },
    {
      id: "4",
      title: "Social Butterfly",
      description: "Made progress in social interaction activities",
      icon: "heart",
      earnedDate: "2026-03-28",
    },
  ],
}

// Mock Recommendations
export const recommendations: Recommendation[] = [
  {
    id: "1",
    title: "Practice Eye Contact Game",
    description: "Spend 5 minutes playing a simple eye contact game during meal times.",
    category: "Communication",
    saved: false,
    completed: false,
  },
  {
    id: "2",
    title: "Daily Sensory Exercises",
    description: "Include 10 minutes of sensory play activities each morning.",
    category: "Sensory",
    saved: true,
    completed: false,
  },
  {
    id: "3",
    title: "Speech Repetition Tasks",
    description: "Repeat simple words and phrases during daily activities.",
    category: "Speech",
    saved: false,
    completed: true,
  },
  {
    id: "4",
    title: "Social Story Reading",
    description: "Read one social story before bedtime each night.",
    category: "Social Skills",
    saved: false,
    completed: false,
  },
]

// Mock Calendar Events
export const calendarEvents: CalendarEvent[] = [
  { id: "1", title: "Speech Therapy", date: "2026-04-22", type: "therapy", time: "10:00 AM", specialistId: "1" },
  { id: "2", title: "ABA Session", date: "2026-04-23", type: "session", time: "2:00 PM", specialistId: "2" },
  { id: "3", title: "Play Activity", date: "2026-04-24", type: "activity", time: "4:00 PM" },
  { id: "4", title: "Speech Therapy", date: "2026-04-25", type: "therapy", time: "10:00 AM", specialistId: "1" },
  { id: "5", title: "OT Session", date: "2026-04-28", type: "session", time: "11:00 AM", specialistId: "3" },
  { id: "6", title: "Group Activity", date: "2026-04-29", type: "activity", time: "3:00 PM" },
  { id: "7", title: "Psychology Session", date: "2026-04-30", type: "session", time: "9:00 AM", specialistId: "4" },
  { id: "8", title: "Speech Therapy", date: "2026-05-02", type: "therapy", time: "10:00 AM", specialistId: "1" },
]

// Mock Notifications
export const notifications: Notification[] = [
  {
    id: "1",
    title: "Upcoming Lesson",
    message: "Speech therapy session with Dr. Sarah Johnson tomorrow at 10:00 AM",
    type: "reminder",
    read: false,
    timestamp: "2026-04-22T08:00:00",
  },
  {
    id: "2",
    title: "Payment Due",
    message: "Monthly subscription payment of $99 is due in 3 days",
    type: "payment",
    read: false,
    timestamp: "2026-04-21T15:30:00",
  },
  {
    id: "3",
    title: "New Message",
    message: "Dr. Michael Chen responded to your question",
    type: "message",
    read: true,
    timestamp: "2026-04-20T11:45:00",
  },
]

// Mock Payments
export const payments: Payment[] = [
  {
    id: "1",
    description: "Monthly Subscription - Premium",
    amount: 99,
    status: "pending",
    dueDate: "2026-04-25",
  },
  {
    id: "2",
    description: "Extra Session - Speech Therapy",
    amount: 75,
    status: "pending",
    dueDate: "2026-04-30",
  },
  {
    id: "3",
    description: "Monthly Subscription - Premium",
    amount: 99,
    status: "paid",
    dueDate: "2026-03-25",
    invoiceUrl: "/invoices/march-2026.pdf",
  },
  {
    id: "4",
    description: "Workshop Registration",
    amount: 45,
    status: "paid",
    dueDate: "2026-03-10",
    invoiceUrl: "/invoices/workshop-march.pdf",
  },
]

// Mock User
export const currentUser: User = {
  id: "1",
  name: "Jennifer Parker",
  email: "jennifer.parker@email.com",
  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
  subscriptionPlan: "Premium",
  child: childData,
  settings: {
    notifications: true,
    darkMode: false,
    language: "English",
    reminders: true,
  },
}

// Mock Messages
export const messages: Message[] = [
  {
    id: "1",
    specialistId: "1",
    content: "Hi Dr. Johnson, I wanted to ask about the homework activities you mentioned.",
    sender: "user",
    timestamp: "2026-04-21T10:30:00",
  },
  {
    id: "2",
    specialistId: "1",
    content: "Of course! The key activities are the mirror exercises and the sound matching game. Try to do these for 10 minutes each day.",
    sender: "specialist",
    timestamp: "2026-04-21T11:15:00",
  },
  {
    id: "3",
    specialistId: "1",
    content: "Thank you! We will start today.",
    sender: "user",
    timestamp: "2026-04-21T11:20:00",
  },
]
