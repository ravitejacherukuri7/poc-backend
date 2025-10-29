import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export const auth = (req: Request, res: Response, next: NextFunction) => {
const header = req.headers.authorization;
if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
const token = header.split(' ')[1];
try {
const payload = jwt.verify(token, env.JWT_SECRET) as { id: string; username: string };
req.user = { id: payload.id, username: payload.username };
next();
} catch (e) {
return res.status(401).json({ message: 'Invalid token' });
}
};