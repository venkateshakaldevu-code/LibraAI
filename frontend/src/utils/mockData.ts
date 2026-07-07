import { Book, Category, User, Recommendation, Reservation, Notification } from '../types'

// ─── Mock Books ───────────────────────────────────────────────────────────────────
export const mockBooks: Book[] = [
  {
    id: '1', title: 'Clean Code', author: 'Robert C. Martin',
    authors: [{ id: 'a1', name: 'Robert C. Martin', booksCount: 5 }],
    publisher: "Prentice Hall", publishedYear: 2008, isbn: '978-0132350884',
    category: 'Software Engineering',
    categories: [{ id: 'c1', name: 'Software Engineering', slug: 'software-engineering', color: 'blue' }],
    description: 'A handbook of agile software craftsmanship. Filled with practical advice to help developers write cleaner, more maintainable code.',
    coverImage: 'https://covers.openlibrary.org/b/id/8739161-L.jpg',
    rating: 4.8, reviewCount: 1243, totalCopies: 5, availableCopies: 3, borrowedCopies: 2, reservedCopies: 0,
    availability: 'available', shelfLocation: 'A-101', language: 'English', pages: 464,
    tags: ['programming', 'best-practices', 'refactoring'],
    difficulty: 'intermediate', isFeatured: true, isNewArrival: false, isTrending: true,
    createdAt: '2024-01-01', updatedAt: '2024-01-01',
  },
  {
    id: '2', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen',
    authors: [{ id: 'a2', name: 'Thomas H. Cormen', booksCount: 3 }],
    publisher: 'MIT Press', publishedYear: 2022, isbn: '978-0262046305',
    category: 'Computer Science',
    categories: [{ id: 'c2', name: 'Computer Science', slug: 'computer-science', color: 'green' }],
    description: 'The leading textbook in algorithms and computer science, known as CLRS, now in its fourth edition.',
    coverImage: 'https://covers.openlibrary.org/b/id/12645297-L.jpg',
    rating: 4.7, reviewCount: 956, totalCopies: 8, availableCopies: 6, borrowedCopies: 2, reservedCopies: 0,
    availability: 'available', shelfLocation: 'B-205', language: 'English', pages: 1312,
    tags: ['algorithms', 'data-structures', 'cs-fundamentals'],
    difficulty: 'advanced', isFeatured: true, isNewArrival: false, isTrending: true,
    createdAt: '2024-01-01', updatedAt: '2024-01-01',
  },
  {
    id: '3', title: 'The Pragmatic Programmer', author: 'Andrew Hunt',
    authors: [{ id: 'a3', name: 'Andrew Hunt', booksCount: 4 }],
    publisher: 'Addison-Wesley', publishedYear: 2019, isbn: '978-0135957059',
    category: 'Software Engineering',
    categories: [{ id: 'c1', name: 'Software Engineering', slug: 'software-engineering', color: 'blue' }],
    description: 'A collection of tips, tricks, and philosophies for software development.',
    coverImage: 'https://covers.openlibrary.org/b/id/8094169-L.jpg',
    rating: 4.6, reviewCount: 834, totalCopies: 4, availableCopies: 0, borrowedCopies: 3, reservedCopies: 1,
    availability: 'borrowed', shelfLocation: 'A-102', language: 'English', pages: 352,
    tags: ['programming', 'career', 'best-practices'],
    difficulty: 'intermediate', isFeatured: false, isNewArrival: false, isTrending: false,
    createdAt: '2024-01-01', updatedAt: '2024-01-01',
  },
  {
    id: '4', title: 'Atomic Habits', author: 'James Clear',
    authors: [{ id: 'a4', name: 'James Clear', booksCount: 2 }],
    publisher: 'Avery', publishedYear: 2018, isbn: '978-0735211292',
    category: 'Self-Help',
    categories: [{ id: 'c3', name: 'Self-Help', slug: 'self-help', color: 'yellow' }],
    description: 'Tiny changes, remarkable results. An easy and proven way to build good habits and break bad ones.',
    coverImage: 'https://covers.openlibrary.org/b/id/10909258-L.jpg',
    rating: 4.9, reviewCount: 5621, totalCopies: 10, availableCopies: 7, borrowedCopies: 3, reservedCopies: 0,
    availability: 'available', shelfLocation: 'C-301', language: 'English', pages: 320,
    tags: ['habits', 'productivity', 'motivation', 'self-improvement'],
    difficulty: 'beginner', isFeatured: true, isNewArrival: false, isTrending: true,
    createdAt: '2024-01-01', updatedAt: '2024-01-01',
  },
  {
    id: '5', title: 'Deep Learning', author: 'Ian Goodfellow',
    authors: [{ id: 'a5', name: 'Ian Goodfellow', booksCount: 2 }],
    publisher: 'MIT Press', publishedYear: 2016, isbn: '978-0262035613',
    category: 'Machine Learning',
    categories: [{ id: 'c4', name: 'Machine Learning', slug: 'machine-learning', color: 'purple' }],
    description: 'The definitive resource on deep learning, covering neural networks and machine learning in depth.',
    coverImage: 'https://covers.openlibrary.org/b/id/8091016-L.jpg',
    rating: 4.7, reviewCount: 723, totalCopies: 6, availableCopies: 4, borrowedCopies: 2, reservedCopies: 0,
    availability: 'available', shelfLocation: 'D-401', language: 'English', pages: 800,
    tags: ['deep-learning', 'neural-networks', 'AI', 'machine-learning'],
    difficulty: 'advanced', isFeatured: true, isNewArrival: true, isTrending: true,
    createdAt: '2024-11-01', updatedAt: '2024-11-01',
  },
  {
    id: '6', title: 'Head First Java', author: 'Kathy Sierra',
    authors: [{ id: 'a6', name: 'Kathy Sierra', booksCount: 6 }],
    publisher: "O'Reilly Media", publishedYear: 2022, isbn: '978-1491910771',
    category: 'Programming',
    categories: [{ id: 'c5', name: 'Programming', slug: 'programming', color: 'red' }],
    description: 'A learner-friendly guide to Java — covers OOP concepts with brain-friendly visuals.',
    coverImage: 'https://covers.openlibrary.org/b/id/8739668-L.jpg',
    rating: 4.5, reviewCount: 1089, totalCopies: 7, availableCopies: 5, borrowedCopies: 2, reservedCopies: 0,
    availability: 'available', shelfLocation: 'A-105', language: 'English', pages: 720,
    tags: ['java', 'oop', 'beginner', 'programming'],
    difficulty: 'beginner', isFeatured: false, isNewArrival: false, isTrending: false,
    createdAt: '2024-01-01', updatedAt: '2024-01-01',
  },
  {
    id: '7', title: 'Operating System Concepts', author: 'Abraham Silberschatz',
    authors: [{ id: 'a7', name: 'Abraham Silberschatz', booksCount: 4 }],
    publisher: 'Wiley', publishedYear: 2021, isbn: '978-1119800361',
    category: 'Operating Systems',
    categories: [{ id: 'c6', name: 'Operating Systems', slug: 'operating-systems', color: 'orange' }],
    description: 'Known as "the dinosaur book", a comprehensive guide to operating system fundamentals.',
    coverImage: 'https://covers.openlibrary.org/b/id/10804090-L.jpg',
    rating: 4.4, reviewCount: 567, totalCopies: 5, availableCopies: 0, borrowedCopies: 4, reservedCopies: 1,
    availability: 'reserved', shelfLocation: 'B-210', language: 'English', pages: 944,
    tags: ['os', 'systems', 'concurrency', 'memory-management'],
    difficulty: 'intermediate', isFeatured: false, isNewArrival: false, isTrending: false,
    createdAt: '2024-01-01', updatedAt: '2024-01-01',
  },
  {
    id: '8', title: 'System Design Interview', author: 'Alex Xu',
    authors: [{ id: 'a8', name: 'Alex Xu', booksCount: 2 }],
    publisher: 'Independently Published', publishedYear: 2020, isbn: '979-8664653403',
    category: 'Software Engineering',
    categories: [{ id: 'c1', name: 'Software Engineering', slug: 'software-engineering', color: 'blue' }],
    description: 'A practical guide to system design, covering scalability, reliability, and performance.',
    coverImage: 'https://covers.openlibrary.org/b/id/13316625-L.jpg',
    rating: 4.8, reviewCount: 2104, totalCopies: 6, availableCopies: 3, borrowedCopies: 3, reservedCopies: 0,
    availability: 'available', shelfLocation: 'A-108', language: 'English', pages: 309,
    tags: ['system-design', 'interviews', 'scalability', 'architecture'],
    difficulty: 'intermediate', isFeatured: false, isNewArrival: true, isTrending: true,
    createdAt: '2024-10-01', updatedAt: '2024-10-01',
  },
]

// ─── Mock Categories ───────────────────────────────────────────────────────────────
export const mockCategories: Category[] = [
  { id: 'c1', name: 'Software Engineering', slug: 'software-engineering', icon: '⚙️', color: 'blue',  booksCount: 45 },
  { id: 'c2', name: 'Computer Science',     slug: 'computer-science',     icon: '💻', color: 'green',  booksCount: 67 },
  { id: 'c3', name: 'Self-Help',            slug: 'self-help',            icon: '🌱', color: 'yellow', booksCount: 32 },
  { id: 'c4', name: 'Machine Learning',     slug: 'machine-learning',     icon: '🤖', color: 'purple', booksCount: 28 },
  { id: 'c5', name: 'Programming',          slug: 'programming',          icon: '🔧', color: 'red',    booksCount: 89 },
  { id: 'c6', name: 'Operating Systems',    slug: 'operating-systems',    icon: '🖥️', color: 'orange', booksCount: 18 },
  { id: 'c7', name: 'Mathematics',          slug: 'mathematics',          icon: '📐', color: 'teal',   booksCount: 41 },
  { id: 'c8', name: 'Data Science',         slug: 'data-science',         icon: '📊', color: 'indigo', booksCount: 35 },
]

// ─── Mock User ─────────────────────────────────────────────────────────────────────
export const mockUser: User = {
  id: 'u1', name: 'Alex Johnson', email: 'alex@university.edu', role: 'student',
  department: 'Computer Science', semester: 5,
  interests: ['Machine Learning', 'Web Development', 'Algorithms'],
  favoriteGenres: ['Technical', 'Self-Help'],
  bio: 'CS student passionate about AI and system design.',
  phone: '+1-555-0123', institution: 'State University',
  joinedAt: '2023-09-01', isVerified: true, isActive: true,
  avatar: '',
  preferences: {
    theme: 'dark', language: 'en', emailNotifications: true,
    pushNotifications: true, weeklyDigest: true, moodTracking: true,
  },
}

// ─── Mock Recommendations ─────────────────────────────────────────────────────────
export const mockRecommendations: Recommendation[] = [
  { book: mockBooks[4], reason: 'Matches your interest in Machine Learning', confidence: 0.95, tags: ['AI', 'machine-learning'] },
  { book: mockBooks[0], reason: 'Popular in Computer Science department', confidence: 0.88, tags: ['programming', 'best-practices'] },
  { book: mockBooks[7], reason: 'Trending among students in your semester', confidence: 0.82, tags: ['system-design', 'interviews'] },
  { book: mockBooks[3], reason: 'Recommended for stress management', confidence: 0.79, tags: ['habits', 'productivity'] },
]

// ─── Mock Reservations ─────────────────────────────────────────────────────────────
export const mockReservations: Reservation[] = [
  {
    id: 'r1', userId: 'u1', bookId: '1', book: mockBooks[0],
    status: 'active', reservedAt: '2024-11-01', dueDate: '2024-11-15',
  },
  {
    id: 'r2', userId: 'u1', bookId: '4', book: mockBooks[3],
    status: 'completed', reservedAt: '2024-10-01', dueDate: '2024-10-15', returnedAt: '2024-10-12',
  },
]

// ─── Mock Notifications ────────────────────────────────────────────────────────────
export const mockNotifications: Notification[] = [
  { id: 'n1', userId: 'u1', type: 'book_available', title: 'Book Available', message: 'The Pragmatic Programmer is now available for reservation!', isRead: false, createdAt: '2024-11-10T10:00:00Z', link: '/books/3' },
  { id: 'n2', userId: 'u1', type: 'due_date', title: 'Due Date Reminder', message: 'Clean Code is due in 3 days. Please return or renew.', isRead: false, createdAt: '2024-11-09T09:00:00Z', link: '/reservations' },
  { id: 'n3', userId: 'u1', type: 'new_arrival', title: 'New Arrival', message: 'Deep Learning 2nd Edition has been added to the library!', isRead: true, createdAt: '2024-11-08T14:00:00Z', link: '/books/5' },
  { id: 'n4', userId: 'u1', type: 'reservation_confirmed', title: 'Reservation Confirmed', message: 'Your reservation for System Design Interview has been confirmed.', isRead: true, createdAt: '2024-11-07T11:00:00Z', link: '/reservations' },
]

// ─── Mood Map ─────────────────────────────────────────────────────────────────────
export const moodBooks: Record<string, Book[]> = {
  happy:       [mockBooks[3], mockBooks[0], mockBooks[7]],
  motivated:   [mockBooks[3], mockBooks[7], mockBooks[2]],
  curious:     [mockBooks[4], mockBooks[1], mockBooks[5]],
  stressed:    [mockBooks[3], mockBooks[2], mockBooks[0]],
  relaxed:     [mockBooks[3], mockBooks[0]],
  sad:         [mockBooks[3], mockBooks[2]],
  excited:     [mockBooks[7], mockBooks[4], mockBooks[1]],
  adventurous: [mockBooks[4], mockBooks[1], mockBooks[7]],
}
