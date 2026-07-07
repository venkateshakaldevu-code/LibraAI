import React from 'react'
import { Link } from 'react-router-dom'
import { Book } from '../types'
import { FiStar, FiMapPin, FiBookOpen } from 'react-icons/fi'

interface BookCardProps {
  book: Book
  compact?: boolean
}

const availabilityColors: Record<string, string> = {
  available:   'badge-green',
  borrowed:    'badge-yellow',
  reserved:    'badge-blue',
  out_of_stock:'badge-red',
}

const availabilityLabels: Record<string, string> = {
  available:    'Available',
  borrowed:     'Borrowed',
  reserved:     'Reserved',
  out_of_stock: 'Out of Stock',
}

export default function BookCard({ book, compact = false }: BookCardProps) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="card group block hover:scale-[1.02] transition-transform duration-200"
    >
      {/* Cover */}
      <div className={`relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 ${compact ? 'h-36' : 'h-52'}`}>
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={e => {
              (e.target as HTMLImageElement).style.display = 'none'
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FiBookOpen className="text-4xl text-primary-300 dark:text-primary-600" />
          </div>
        )}
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {book.isNewArrival && <span className="badge-blue text-[10px] px-2 py-0.5 rounded-full font-semibold bg-blue-500 text-white">NEW</span>}
          {book.isTrending  && <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-orange-500 text-white">🔥 Hot</span>}
        </div>
        <div className="absolute top-2 right-2">
          <span className={`${availabilityColors[book.availability]} text-[10px]`}>
            {availabilityLabels[book.availability]}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {book.title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{book.author}</p>

        {!compact && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5 line-clamp-2">{book.description}</p>
        )}

        <div className="flex items-center justify-between mt-3">
          {/* Rating */}
          <div className="flex items-center gap-1">
            <FiStar className="text-yellow-400 fill-yellow-400" size={12} />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{book.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-400">({book.reviewCount})</span>
          </div>

          {/* Shelf */}
          {!compact && (
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <FiMapPin size={11} />
              <span>{book.shelfLocation}</span>
            </div>
          )}
        </div>

        {!compact && (
          <div className="mt-2 flex flex-wrap gap-1">
            {book.tags.slice(0, 2).map((tag: string) => (
              <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-dark-border text-gray-500 dark:text-gray-400">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
