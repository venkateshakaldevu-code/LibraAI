// ─── User & Auth ────────────────────────────────────────────────────────────────
export type UserRole = 'student' | 'faculty' | 'researcher' | 'librarian' | 'general_reader' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  department?: string
  semester?: number
  interests?: string[]
  favoriteGenres?: string[]
  bio?: string
  phone?: string
  institution?: string
  joinedAt: string
  isVerified: boolean
  isActive: boolean
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  language: string
  emailNotifications: boolean
  pushNotifications: boolean
  weeklyDigest: boolean
  moodTracking: boolean
}

export interface AuthState {
  user: User | null
  token: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface LoginPayload { email: string; password: string }
export interface RegisterPayload {
  name: string; email: string; password: string; role: UserRole
  department?: string; institution?: string
}

// ─── Books ───────────────────────────────────────────────────────────────────────
export type BookAvailability = 'available' | 'borrowed' | 'reserved' | 'out_of_stock'
export type DifficultyLevel   = 'beginner' | 'intermediate' | 'advanced'

export interface Book {
  id: string
  title: string
  author: string
  authors: Author[]
  publisher: string
  publishedYear: number
  isbn: string
  isbn13?: string
  category: string
  categories: Category[]
  description: string
  coverImage: string
  rating: number
  reviewCount: number
  totalCopies: number
  availableCopies: number
  borrowedCopies: number
  reservedCopies: number
  availability: BookAvailability
  shelfLocation: string
  language: string
  pages: number
  edition?: string
  tags: string[]
  difficulty?: DifficultyLevel
  isFeatured: boolean
  isNewArrival: boolean
  isTrending: boolean
  createdAt: string
  updatedAt: string
  summary?: BookSummary
}

export interface BookSummary {
  overview: string
  mainConcepts: string[]
  difficultyLevel: DifficultyLevel
  bestSuitedFor: string[]
  learningOutcomes: string[]
  estimatedReadTime: string
}

export interface Author {
  id: string
  name: string
  bio?: string
  photo?: string
  nationality?: string
  booksCount?: number
}

export interface Category {
  id: string
  name: string
  slug: string
  icon?: string
  color?: string
  booksCount?: number
}

// ─── Recommendations ─────────────────────────────────────────────────────────────
export type Mood = 'happy' | 'sad' | 'motivated' | 'relaxed' | 'curious' | 'stressed' | 'excited' | 'adventurous'

export interface Recommendation {
  book: Book
  reason: string
  confidence: number
  tags: string[]
}

// ─── Reservations ─────────────────────────────────────────────────────────────────
export type ReservationStatus = 'pending' | 'active' | 'completed' | 'cancelled' | 'expired'

export interface Reservation {
  id: string
  userId: string
  bookId: string
  book: Book
  status: ReservationStatus
  reservedAt: string
  dueDate?: string
  returnedAt?: string
  notes?: string
}

// ─── Reviews ─────────────────────────────────────────────────────────────────────
export interface Review {
  id: string
  userId: string
  bookId: string
  user: Pick<User, 'id' | 'name' | 'avatar' | 'role'>
  rating: number
  content: string
  likes: number
  isLiked?: boolean
  isReported?: boolean
  createdAt: string
  updatedAt: string
}

// ─── Notifications ────────────────────────────────────────────────────────────────
export type NotificationType = 'book_available' | 'new_arrival' | 'due_date' | 'reservation_confirmed' | 'system'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  link?: string
  isRead: boolean
  createdAt: string
}

// ─── Search ───────────────────────────────────────────────────────────────────────
export interface SearchResult {
  books: Book[]
  total: number
  page: number
  limit: number
  totalPages: number
  query: string
  intent?: string
  suggestions?: string[]
}

export interface SearchFilters {
  query?: string
  category?: string
  author?: string
  availability?: BookAvailability
  difficulty?: DifficultyLevel
  language?: string
  year?: number
  minRating?: number
  tags?: string[]
  sortBy?: 'relevance' | 'rating' | 'newest' | 'title' | 'author'
  page?: number
  limit?: number
}

// ─── Study Planner ────────────────────────────────────────────────────────────────
export interface StudyPlan {
  id: string
  userId: string
  title: string
  books: Book[]
  startDate: string
  endDate: string
  weeklySchedule: WeeklySchedule[]
  createdAt: string
}

export interface WeeklySchedule {
  week: number
  days: DaySchedule[]
}

export interface DaySchedule {
  day: string
  tasks: string[]
  book?: string
  chapters?: string
  duration: string
}

// ─── Analytics ────────────────────────────────────────────────────────────────────
export interface AnalyticsData {
  totalBooks: number
  totalUsers: number
  totalReservations: number
  totalReviews: number
  activeBorrows: number
  overdueBooks: number
  popularCategories: { category: string; count: number }[]
  borrowTrends: { month: string; count: number }[]
  userGrowth: { month: string; count: number }[]
  topBooks: Book[]
}

// ─── Pagination ───────────────────────────────────────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  errors?: { field: string; message: string }[]
}
