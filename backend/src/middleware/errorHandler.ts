import { Request, Response, NextFunction } from 'express'

export class AppError extends Error {
  statusCode: number
  isOperational: boolean
  constructor(message: string, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true
    Error.captureStackTrace(this, this.constructor)
  }
}

export const errorHandler = (err: Error | AppError, req: Request, res: Response, _next: NextFunction) => {
  const statusCode = (err as AppError).statusCode || 500
  console.error(`[${req.method} ${req.path}] ${statusCode} - ${err.message}`)
  res.status(statusCode).json({ success:false, message: err.message || 'Internal server error' })
}
