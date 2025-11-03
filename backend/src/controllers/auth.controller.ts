import { Request, Response } from 'express'
import { z } from 'zod'
import { loginUser, registerUser } from '../services/auth.service'
import { AppError } from '../middleware/error-handler'

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export async function register(req: Request, res: Response): Promise<void> {
  const parsed = authSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ success: false, message: 'Invalid input' })
    return
  }
  try {
    const { user, token } = await registerUser(parsed.data.email, parsed.data.password)
    res.status(201).json({ success: true, data: { user: { id: user.id, email: user.email }, token } })
  } catch (e: any) {
    throw new AppError(e.message || 'Registration failed', e.message?.includes('already') ? 409 : 400)
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const parsed = authSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ success: false, message: 'Invalid input' })
    return
  }
  try {
    const { user, token } = await loginUser(parsed.data.email, parsed.data.password)
    res.json({ success: true, data: { user: { id: user.id, email: user.email }, token } })
  } catch (e: any) {
    throw new AppError('Invalid credentials', 401)
  }
}


