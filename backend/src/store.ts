import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

// ─── Types ────────────────────────────────────────────────────────────────────
export interface User {
  id: string; name: string; email: string; passwordHash: string
  role: string; avatar: string; bio: string; phone: string
  department: string; institution: string; semester: number
  interests: string[]; favoriteGenres: string[]
  isVerified: boolean; isActive: boolean; joinedAt: string
}

export interface Book {
  id: string; title: string; author: string; publisher: string
  publishedYear: number; isbn: string; category: string
  description: string; coverImage: string; rating: number
  reviewCount: number; totalCopies: number; availableCopies: number
  borrowedCopies: number; reservedCopies: number; availability: string
  shelfLocation: string; language: string; pages: number
  tags: string[]; difficulty: string
  isFeatured: boolean; isNewArrival: boolean; isTrending: boolean
  createdAt: string; updatedAt: string
}

export interface Reservation {
  id: string; userId: string; bookId: string; status: string
  reservedAt: string; dueDate: string; returnedAt?: string
}

export interface Review {
  id: string; userId: string; bookId: string
  rating: number; content: string; likes: number
  createdAt: string; updatedAt: string
}

export interface Notification {
  id: string; userId: string; type: string
  title: string; message: string; link?: string
  isRead: boolean; createdAt: string
}

// ─── Seed Books ───────────────────────────────────────────────────────────────
const BOOKS: Book[] = [
  { id:'b1', title:'Clean Code', author:'Robert C. Martin', publisher:'Prentice Hall', publishedYear:2008, isbn:'978-0132350884', category:'Software Engineering', description:'A handbook of agile software craftsmanship with practical advice to write cleaner, maintainable code.', coverImage:'https://covers.openlibrary.org/b/id/8739161-L.jpg', rating:4.8, reviewCount:1243, totalCopies:5, availableCopies:3, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'A-101', language:'English', pages:464, tags:['programming','best-practices','refactoring'], difficulty:'intermediate', isFeatured:true, isNewArrival:false, isTrending:true, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b2', title:'Introduction to Algorithms', author:'Thomas H. Cormen', publisher:'MIT Press', publishedYear:2022, isbn:'978-0262046305', category:'Computer Science', description:'The leading textbook in algorithms and computer science, now in its fourth edition.', coverImage:'https://covers.openlibrary.org/b/id/12645297-L.jpg', rating:4.7, reviewCount:956, totalCopies:8, availableCopies:6, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'B-205', language:'English', pages:1312, tags:['algorithms','data-structures','cs-fundamentals'], difficulty:'advanced', isFeatured:true, isNewArrival:false, isTrending:true, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b3', title:'The Pragmatic Programmer', author:'Andrew Hunt', publisher:'Addison-Wesley', publishedYear:2019, isbn:'978-0135957059', category:'Software Engineering', description:'Tips, tricks, and philosophies for software development professionals.', coverImage:'https://covers.openlibrary.org/b/id/8094169-L.jpg', rating:4.6, reviewCount:834, totalCopies:4, availableCopies:2, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'A-102', language:'English', pages:352, tags:['programming','career','best-practices'], difficulty:'intermediate', isFeatured:false, isNewArrival:false, isTrending:false, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b4', title:'Atomic Habits', author:'James Clear', publisher:'Avery', publishedYear:2018, isbn:'978-0735211292', category:'Self-Help', description:'Tiny changes, remarkable results. Build good habits and break bad ones.', coverImage:'https://covers.openlibrary.org/b/id/10909258-L.jpg', rating:4.9, reviewCount:5621, totalCopies:10, availableCopies:7, borrowedCopies:3, reservedCopies:0, availability:'available', shelfLocation:'C-301', language:'English', pages:320, tags:['habits','productivity','motivation'], difficulty:'beginner', isFeatured:true, isNewArrival:false, isTrending:true, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b5', title:'Deep Learning', author:'Ian Goodfellow', publisher:'MIT Press', publishedYear:2016, isbn:'978-0262035613', category:'Machine Learning', description:'The definitive resource on deep learning covering neural networks in depth.', coverImage:'https://covers.openlibrary.org/b/id/8091016-L.jpg', rating:4.7, reviewCount:723, totalCopies:6, availableCopies:4, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'D-401', language:'English', pages:800, tags:['deep-learning','neural-networks','AI'], difficulty:'advanced', isFeatured:true, isNewArrival:true, isTrending:true, createdAt:'2024-11-01', updatedAt:'2024-11-01' },
  { id:'b6', title:'Head First Java', author:'Kathy Sierra', publisher:"O'Reilly Media", publishedYear:2022, isbn:'978-1491910771', category:'Programming', description:'A learner-friendly guide to Java with brain-friendly visuals and OOP concepts.', coverImage:'https://covers.openlibrary.org/b/id/8739668-L.jpg', rating:4.5, reviewCount:1089, totalCopies:7, availableCopies:5, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'A-105', language:'English', pages:720, tags:['java','oop','beginner'], difficulty:'beginner', isFeatured:false, isNewArrival:false, isTrending:false, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b7', title:'Operating System Concepts', author:'Abraham Silberschatz', publisher:'Wiley', publishedYear:2021, isbn:'978-1119800361', category:'Operating Systems', description:'The "dinosaur book" — comprehensive guide to OS fundamentals.', coverImage:'https://covers.openlibrary.org/b/id/10804090-L.jpg', rating:4.4, reviewCount:567, totalCopies:5, availableCopies:2, borrowedCopies:2, reservedCopies:1, availability:'available', shelfLocation:'B-210', language:'English', pages:944, tags:['os','systems','concurrency'], difficulty:'intermediate', isFeatured:false, isNewArrival:false, isTrending:false, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b8', title:'System Design Interview', author:'Alex Xu', publisher:'Independently Published', publishedYear:2020, isbn:'979-8664653403', category:'Software Engineering', description:'Practical guide to system design covering scalability, reliability, and performance.', coverImage:'https://covers.openlibrary.org/b/id/13316625-L.jpg', rating:4.8, reviewCount:2104, totalCopies:6, availableCopies:3, borrowedCopies:3, reservedCopies:0, availability:'available', shelfLocation:'A-108', language:'English', pages:309, tags:['system-design','interviews','scalability'], difficulty:'intermediate', isFeatured:false, isNewArrival:true, isTrending:true, createdAt:'2024-10-01', updatedAt:'2024-10-01' },
  { id:'b9', title:'Designing Data-Intensive Applications', author:'Martin Kleppmann', publisher:"O'Reilly Media", publishedYear:2017, isbn:'978-1449373320', category:'Software Engineering', description:'Guide to building scalable and reliable systems with modern data architecture.', coverImage:'https://covers.openlibrary.org/b/id/8091016-L.jpg', rating:4.9, reviewCount:3456, totalCopies:5, availableCopies:4, borrowedCopies:1, reservedCopies:0, availability:'available', shelfLocation:'A-110', language:'English', pages:594, tags:['distributed-systems','databases','architecture'], difficulty:'advanced', isFeatured:true, isNewArrival:false, isTrending:true, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b10', title:'Python Crash Course', author:'Eric Matthes', publisher:'No Starch Press', publishedYear:2023, isbn:'978-1718502703', category:'Programming', description:'A hands-on, project-based introduction to programming in Python.', coverImage:'https://covers.openlibrary.org/b/id/12547486-L.jpg', rating:4.6, reviewCount:2890, totalCopies:8, availableCopies:6, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'A-112', language:'English', pages:544, tags:['python','beginner','programming'], difficulty:'beginner', isFeatured:false, isNewArrival:true, isTrending:true, createdAt:'2024-09-01', updatedAt:'2024-09-01' },
  { id:'b11', title:'You Don\'t Know JS', author:'Kyle Simpson', publisher:'O\'Reilly Media', publishedYear:2020, isbn:'978-1491904244', category:'Programming', description:'A deep dive into the JavaScript language and its core mechanisms.', coverImage:'https://covers.openlibrary.org/b/id/8094169-L.jpg', rating:4.7, reviewCount:1567, totalCopies:4, availableCopies:3, borrowedCopies:1, reservedCopies:0, availability:'available', shelfLocation:'A-115', language:'English', pages:278, tags:['javascript','web','frontend'], difficulty:'intermediate', isFeatured:false, isNewArrival:false, isTrending:false, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
  { id:'b12', title:'The Psychology of Money', author:'Morgan Housel', publisher:'Harriman House', publishedYear:2020, isbn:'978-0857199096', category:'Self-Help', description:'Timeless lessons on wealth, greed, and happiness from 19 short stories.', coverImage:'https://covers.openlibrary.org/b/id/12645297-L.jpg', rating:4.8, reviewCount:4210, totalCopies:9, availableCopies:7, borrowedCopies:2, reservedCopies:0, availability:'available', shelfLocation:'C-305', language:'English', pages:256, tags:['finance','psychology','self-improvement'], difficulty:'beginner', isFeatured:true, isNewArrival:false, isTrending:true, createdAt:'2024-01-01', updatedAt:'2024-01-01' },
]

// ─── Seed Users ───────────────────────────────────────────────────────────────
async function hashPwd(p: string) { return bcrypt.hash(p, 10) }

// ─── In-Memory Store ──────────────────────────────────────────────────────────
class Store {
  users: User[] = []
  books: Book[] = [...BOOKS]
  reservations: Reservation[] = []
  reviews: Review[] = []
  notifications: Notification[] = []

  async seed() {
    const pwd = await hashPwd('password123')
    this.users = [
      { id:'u1', name:'Alex Johnson',    email:'student@libraai.com',    passwordHash:pwd, role:'student',       avatar:'', bio:'CS student passionate about AI and system design.', phone:'+1-555-0123', department:'Computer Science', institution:'State University', semester:5, interests:['Machine Learning','Web Development','Algorithms'], favoriteGenres:['Technical','Self-Help'], isVerified:true, isActive:true, joinedAt:'2023-09-01' },
      { id:'u2', name:'Dr. Maria Chen',  email:'faculty@libraai.com',    passwordHash:pwd, role:'faculty',       avatar:'', bio:'Mathematics professor with 15 years of teaching experience.', phone:'', department:'Mathematics', institution:'State University', semester:0, interests:['Mathematics','Statistics'], favoriteGenres:['Academic'], isVerified:true, isActive:true, joinedAt:'2022-01-15' },
      { id:'u3', name:'James Research',  email:'researcher@libraai.com', passwordHash:pwd, role:'researcher',    avatar:'', bio:'Physics researcher specializing in quantum computing.', phone:'', department:'Physics', institution:'Research Institute', semester:0, interests:['Quantum Computing','Physics'], favoriteGenres:['Scientific'], isVerified:true, isActive:true, joinedAt:'2022-06-10' },
      { id:'u4', name:'Sarah Librarian', email:'librarian@libraai.com',  passwordHash:pwd, role:'librarian',     avatar:'', bio:'Head librarian managing digital and physical collections.', phone:'', department:'Library', institution:'State University', semester:0, interests:['Library Science'], favoriteGenres:['All'], isVerified:true, isActive:true, joinedAt:'2021-03-20' },
      { id:'u5', name:'Admin User',      email:'admin@libraai.com',      passwordHash:pwd, role:'admin',         avatar:'', bio:'System administrator.', phone:'', department:'IT', institution:'State University', semester:0, interests:[], favoriteGenres:[], isVerified:true, isActive:true, joinedAt:'2020-01-01' },
    ]
    // Seed sample reviews
    this.reviews = [
      { id:'rv1', userId:'u2', bookId:'b1', rating:5, content:'This book completely changed how I write code. Essential reading for any developer.', likes:24, createdAt:'2024-10-15T10:00:00Z', updatedAt:'2024-10-15T10:00:00Z' },
      { id:'rv2', userId:'u3', bookId:'b1', rating:4, content:'Great principles. Some examples feel dated but core ideas are timeless.', likes:18, createdAt:'2024-09-22T14:00:00Z', updatedAt:'2024-09-22T14:00:00Z' },
      { id:'rv3', userId:'u2', bookId:'b4', rating:5, content:'Life-changing book. The 1% better every day philosophy is incredibly powerful.', likes:31, createdAt:'2024-08-05T09:00:00Z', updatedAt:'2024-08-05T09:00:00Z' },
      { id:'rv4', userId:'u3', bookId:'b5', rating:5, content:'The definitive ML textbook. Dense but worth every page.', likes:42, createdAt:'2024-07-20T11:00:00Z', updatedAt:'2024-07-20T11:00:00Z' },
    ]
    // Seed sample notifications for u1
    this.notifications = [
      { id:'n1', userId:'u1', type:'book_available', title:'Book Available!', message:'The Pragmatic Programmer is now available for reservation.', link:'/books/b3', isRead:false, createdAt: new Date(Date.now()-3600000).toISOString() },
      { id:'n2', userId:'u1', type:'due_date', title:'Due Date Reminder', message:'Your reservation for Clean Code is due in 3 days.', link:'/reservations', isRead:false, createdAt: new Date(Date.now()-86400000).toISOString() },
      { id:'n3', userId:'u1', type:'new_arrival', title:'New Arrival 📚', message:'Python Crash Course (2023 edition) has just been added!', link:'/books/b10', isRead:true, createdAt: new Date(Date.now()-172800000).toISOString() },
    ]
    console.log('✅ In-memory store seeded:', this.users.length, 'users,', this.books.length, 'books')
  }

  findUser(id: string)    { return this.users.find(u => u.id === id) }
  findUserByEmail(e: string) { return this.users.find(u => u.email === e.toLowerCase()) }
  findBook(id: string)    { return this.books.find(b => b.id === id) }
}

export const store = new Store()
