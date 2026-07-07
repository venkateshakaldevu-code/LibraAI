import React from 'react'
import { FiStar, FiUser, FiThumbsUp, FiFlag, FiTrash2 } from 'react-icons/fi'
import { Review } from '../types'
import { useAuth } from '../context/AuthContext'
import { format } from 'date-fns'

interface ReviewCardProps {
  review: Review
  onLike?: (id: string) => void
  onReport?: (id: string) => void
  onDelete?: (id: string) => void
}

export default function ReviewCard({ review, onLike, onReport, onDelete }: ReviewCardProps) {
  const { user } = useAuth()
  const isOwner = user?.id === review.userId

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold flex-shrink-0">
            {review.user.avatar
              ? <img src={review.user.avatar} alt="" className="avatar w-10 h-10" />
              : <FiUser size={18} />
            }
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{review.user.name}</p>
            <p className="text-xs text-gray-400">{format(new Date(review.createdAt), 'MMM d, yyyy')}</p>
          </div>
        </div>
        {/* Stars */}
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <FiStar
              key={i}
              size={14}
              className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}
            />
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{review.content}</p>
      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100 dark:border-dark-border">
        <button
          onClick={() => onLike?.(review.id)}
          className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${review.isLiked ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 hover:text-primary-600'}`}
        >
          <FiThumbsUp size={13} />
          <span>{review.likes} Helpful</span>
        </button>
        {!isOwner && (
          <button
            onClick={() => onReport?.(review.id)}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-500 transition-colors"
          >
            <FiFlag size={13} /> Report
          </button>
        )}
        {(isOwner || user?.role === 'admin') && (
          <button
            onClick={() => onDelete?.(review.id)}
            className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors ml-auto"
          >
            <FiTrash2 size={13} /> Delete
          </button>
        )}
      </div>
    </div>
  )
}
