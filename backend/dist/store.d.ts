export interface User {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    role: string;
    avatar: string;
    bio: string;
    phone: string;
    department: string;
    institution: string;
    semester: number;
    interests: string[];
    favoriteGenres: string[];
    isVerified: boolean;
    isActive: boolean;
    joinedAt: string;
}
export interface Book {
    id: string;
    title: string;
    author: string;
    publisher: string;
    publishedYear: number;
    isbn: string;
    category: string;
    description: string;
    coverImage: string;
    rating: number;
    reviewCount: number;
    totalCopies: number;
    availableCopies: number;
    borrowedCopies: number;
    reservedCopies: number;
    availability: string;
    shelfLocation: string;
    language: string;
    pages: number;
    tags: string[];
    difficulty: string;
    isFeatured: boolean;
    isNewArrival: boolean;
    isTrending: boolean;
    createdAt: string;
    updatedAt: string;
}
export interface Reservation {
    id: string;
    userId: string;
    bookId: string;
    status: string;
    reservedAt: string;
    dueDate: string;
    returnedAt?: string;
}
export interface Review {
    id: string;
    userId: string;
    bookId: string;
    rating: number;
    content: string;
    likes: number;
    createdAt: string;
    updatedAt: string;
}
export interface Notification {
    id: string;
    userId: string;
    type: string;
    title: string;
    message: string;
    link?: string;
    isRead: boolean;
    createdAt: string;
}
declare class Store {
    users: User[];
    books: Book[];
    reservations: Reservation[];
    reviews: Review[];
    notifications: Notification[];
    seed(): Promise<void>;
    findUser(id: string): User | undefined;
    findUserByEmail(e: string): User | undefined;
    findBook(id: string): Book | undefined;
}
export declare const store: Store;
export {};
//# sourceMappingURL=store.d.ts.map