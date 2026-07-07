import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { store } from '../store'

export interface AuthRequest extends Request { userId?: string; userRole?: string }

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7) : null
  if (!token) return res.status(401).json({ success:false, message:'Access token required' }) as unknown as void
  try {
    const d = jwt.verify(token, process.env.JWT_SECRET || 'libra-secret') as { userId:string; role:string }
    const user = store.findUser(d.userId)
    if (!user || !user.isActive) return res.status(401).json({ success:false, message:'User not found' }) as unknown as void
    req.userId = d.userId; req.userRole = d.role
    next()
  } catch {
    return res.status(401).json({ success:false, message:'Invalid or expired token' }) as unknown as void
  }
}

export const requireRole = (...roles: string[]) =>
  (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.userRole || !roles.includes(req.userRole))
      return res.status(403).json({ success:false, message:'Insufficient permissions' }) as unknown as void
    next()
  }

export const optionalAuth = (req: AuthRequest, _res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.slice(7)
    if (token) {
      const d = jwt.verify(token, process.env.JWT_SECRET || 'libra-secret') as { userId:string; role:string }
      req.userId = d.userId; req.userRole = d.role
    }
  } catch { /* continue */ }
  next()
}
