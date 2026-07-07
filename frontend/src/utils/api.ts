import axios, { AxiosInstance, AxiosError } from 'axios'
import {
  User, Book, Review, Reservation, Notification,
  SearchResult, SearchFilters, AnalyticsData,
  PaginatedResponse, ApiResponse, Recommendation,
  LoginPayload, RegisterPayload
} from '../types'

// ─── Axios Instance ───────────────────────────────────────────────────────────────
const BASE_URL = (import.meta as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || '/api/v1'

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor – attach JWT
api.interceptors.request.use(config => {
  const token = localStorage.getItem('libra_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Response interceptor – handle 401
api.interceptors.response.use(
  res => res,
  async (error: AxiosError<ApiResponse>) => {
    const original = error.config as typeof error.config & { _retry?: boolean }
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refresh = localStorage.getItem('libra_refresh')
        const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken: refresh })
        localStorage.setItem('libra_token', data.data.token)
        original.headers!.Authorization = `Bearer ${data.data.token}`
        return api(original)
      } catch {
        localStorage.removeItem('libra_token')
        localStorage.removeItem('libra_refresh')
        window.location.href = '/login'
      }
    }
    const msg = error.response?.data?.message || error.message || 'An error occurred'
    return Promise.reject(new Error(msg))
  }
)

// ─── Auth API ────────────────────────────────────────────────────────────────────
export const authApi = {
  login: async (p: LoginPayload) => {
    const { data } = await api.post<ApiResponse<{ user: User; token: string; refreshToken: string }>>('/auth/login', p)
    return data.data!
  },
  register: async (p: RegisterPayload) => {
    const { data } = await api.post<ApiResponse<{ user: User; token: string; refreshToken: string }>>('/auth/register', p)
    return data.data!
  },
  logout: () => api.post('/auth/logout'),
  getMe: async () => {
    const { data } = await api.get<ApiResponse<User>>('/auth/me')
    return data.data!
  },
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) => api.post('/auth/reset-password', { token, password }),
  verifyEmail: (token: string) => api.post('/auth/verify-email', { token }),
}

// ─── User API ─────────────────────────────────────────────────────────────────────
export const userApi = {
  updateProfile: async (data: Partial<User>) => {
    const { data: res } = await api.put<ApiResponse<User>>('/users/profile', data)
    return res.data!
  },
  uploadAvatar: async (file: File) => {
    const fd = new FormData(); fd.append('avatar', file)
    const { data } = await api.post<ApiResponse<{ url: string }>>('/users/avatar', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return data.data!
  },
  getUsers: async (page = 1, limit = 20) => {
    const { data } = await api.get<ApiResponse<PaginatedResponse<User>>>(`/users?page=${page}&limit=${limit}`)
    return data.data!
  },
  getUserById: async (id: string) => {
    const { data } = await api.get<ApiResponse<User>>(`/users/${id}`)
    return data.data!
  },
  deleteUser: (id: string) => api.delete(`/users/${id}`),
  updateUserRole: async (id: string, role: string) => {
    const { data } = await api.put<ApiResponse<User>>(`/users/${id}/role`, { role })
    return data.data!
  },
}

// ─── Book API ─────────────────────────────────────────────────────────────────────
export const bookApi = {
  getBooks: async (filters?: Partial<SearchFilters>) => {
    const params = new URLSearchParams(filters as Record<string,string>)
    const { data } = await api.get<ApiResponse<SearchResult>>(`/books?${params}`)
    return data.data!
  },
  getBookById: async (id: string) => {
    const { data } = await api.get<ApiResponse<Book>>(`/books/${id}`)
    return data.data!
  },
  searchBooks: async (filters: SearchFilters) => {
    const params = new URLSearchParams(
      Object.fromEntries(Object.entries(filters).filter(([,v]) => v !== undefined && v !== '').map(([k,v]) => [k, String(v)]))
    )
    const { data } = await api.get<ApiResponse<SearchResult>>(`/books/search?${params}`)
    return data.data!
  },
  nlpSearch: async (query: string) => {
    const { data } = await api.post<ApiResponse<SearchResult>>('/books/nlp-search', { query })
    return data.data!
  },
  getNewArrivals: async (limit = 8) => {
    const { data } = await api.get<ApiResponse<Book[]>>(`/books/new-arrivals?limit=${limit}`)
    return data.data!
  },
  getTrending: async (limit = 8) => {
    const { data } = await api.get<ApiResponse<Book[]>>(`/books/trending?limit=${limit}`)
    return data.data!
  },
  getFeatured: async () => {
    const { data } = await api.get<ApiResponse<Book[]>>('/books/featured')
    return data.data!
  },
  getSimilar: async (id: string) => {
    const { data } = await api.get<ApiResponse<Book[]>>(`/books/${id}/similar`)
    return data.data!
  },
  getBookSummary: async (id: string) => {
    const { data } = await api.get<ApiResponse<Book['summary']>>(`/books/${id}/summary`)
    return data.data!
  },
  createBook: async (book: Partial<Book>) => {
    const { data } = await api.post<ApiResponse<Book>>('/books', book)
    return data.data!
  },
  updateBook: async (id: string, book: Partial<Book>) => {
    const { data } = await api.put<ApiResponse<Book>>(`/books/${id}`, book)
    return data.data!
  },
  deleteBook: (id: string) => api.delete(`/books/${id}`),
}

// ─── Recommendations API ──────────────────────────────────────────────────────────
export const recommendationApi = {
  getPersonalized: async () => {
    const { data } = await api.get<ApiResponse<Recommendation[]>>('/recommendations/personalized')
    return data.data!
  },
  getByMood: async (mood: string) => {
    const { data } = await api.get<ApiResponse<Recommendation[]>>(`/recommendations/mood/${mood}`)
    return data.data!
  },
  getBySubject: async (subject: string) => {
    const { data } = await api.get<ApiResponse<Recommendation[]>>(`/recommendations/subject/${subject}`)
    return data.data!
  },
  analyzeSyllabus: async (file: File) => {
    const fd = new FormData(); fd.append('syllabus', file)
    const { data } = await api.post<ApiResponse<{ subjects: string[]; books: Recommendation[] }>>('/recommendations/syllabus', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return data.data!
  },
}

// ─── Reservation API ──────────────────────────────────────────────────────────────
export const reservationApi = {
  getMyReservations: async () => {
    const { data } = await api.get<ApiResponse<Reservation[]>>('/reservations/my')
    return data.data!
  },
  createReservation: async (bookId: string) => {
    const { data } = await api.post<ApiResponse<Reservation>>('/reservations', { bookId })
    return data.data!
  },
  cancelReservation: (id: string) => api.delete(`/reservations/${id}`),
  joinWaitlist: async (bookId: string) => {
    const { data } = await api.post<ApiResponse<{ position: number }>>(`/reservations/waitlist/${bookId}`)
    return data.data!
  },
  leaveWaitlist: (bookId: string) => api.delete(`/reservations/waitlist/${bookId}`),
  getAllReservations: async (page = 1) => {
    const { data } = await api.get<ApiResponse<PaginatedResponse<Reservation>>>(`/reservations?page=${page}`)
    return data.data!
  },
}

// ─── Review API ───────────────────────────────────────────────────────────────────
export const reviewApi = {
  getBookReviews: async (bookId: string) => {
    const { data } = await api.get<ApiResponse<Review[]>>(`/reviews/book/${bookId}`)
    return data.data!
  },
  createReview: async (bookId: string, rating: number, content: string) => {
    const { data } = await api.post<ApiResponse<Review>>('/reviews', { bookId, rating, content })
    return data.data!
  },
  updateReview: async (id: string, rating: number, content: string) => {
    const { data } = await api.put<ApiResponse<Review>>(`/reviews/${id}`, { rating, content })
    return data.data!
  },
  deleteReview: (id: string) => api.delete(`/reviews/${id}`),
  likeReview: (id: string) => api.post(`/reviews/${id}/like`),
  reportReview: (id: string, reason: string) => api.post(`/reviews/${id}/report`, { reason }),
}

// ─── Notification API ─────────────────────────────────────────────────────────────
export const notificationApi = {
  getNotifications: async () => {
    const { data } = await api.get<ApiResponse<Notification[]>>('/notifications')
    return data.data!
  },
  markAsRead: (id: string) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (id: string) => api.delete(`/notifications/${id}`),
}

// ─── Analytics API ────────────────────────────────────────────────────────────────
export const analyticsApi = {
  getAdminAnalytics: async () => {
    const { data } = await api.get<ApiResponse<AnalyticsData>>('/analytics/admin')
    return data.data!
  },
  getLibrarianStats: async () => {
    const { data } = await api.get<ApiResponse<AnalyticsData>>('/analytics/librarian')
    return data.data!
  },
}

// ─── Study Plan API ───────────────────────────────────────────────────────────────
export const studyPlanApi = {
  generate: async (bookIds: string[], startDate: string, endDate: string) => {
    const { data } = await api.post('/study-plans/generate', { bookIds, startDate, endDate })
    return data
  },
  getMyPlans: async () => {
    const { data } = await api.get('/study-plans/my')
    return data
  },
}

export default api
