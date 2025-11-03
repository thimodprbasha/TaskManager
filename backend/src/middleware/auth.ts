import { Request, Response, NextFunction } from 'express'
import jwt, { SignOptions } from 'jsonwebtoken'
import { env } from '../config/env'

export interface AuthPayload {
  userId: string
  email: string
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ success: false, message: 'Unauthorized' })
    return
  }
  const token = header.slice(7)
  try {
    const payload = jwt.verify(token, env.jwtSecret) as AuthPayload
    ;(req as any).auth = payload
    next()
  } catch {
    res.status(401).json({ success: false, message: 'Invalid token' })
  }
}

export function signToken(payload: AuthPayload, expiresIn: string = env.jwtExpiresIn): string {
  const options: SignOptions = { expiresIn: expiresIn as any }
  return jwt.sign(payload, env.jwtSecret as unknown as jwt.Secret, options)
}


