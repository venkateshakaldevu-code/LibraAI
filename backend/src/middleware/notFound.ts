import { Router } from 'express'
const router = Router()
export const notFound = (_req: import('express').Request, res: import('express').Response) =>
  res.status(404).json({ success:false, message:'Route not found' })
router.use(notFound)
export default router
