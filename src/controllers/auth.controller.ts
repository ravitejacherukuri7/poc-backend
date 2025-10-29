import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { hashPassword, comparePassword } from '../utils/hash';
import { env } from '../config/env';

export const signup = async (req: Request, res: Response) => {
const { username, email, password } = req.body as { username: string; email: string; password: string };
const exists = await User.findOne({ $or: [{ email }, { username }] });
if (exists) return res.status(409).json({ message: 'User with email or username already exists' });

const passwordHash = await hashPassword(password);
const user = await User.create({ username, email, passwordHash });
return res.status(201).json({ id: user._id, username: user.username, email: user.email });
};

export const login = async (req: Request, res: Response) => {
const { email, password } = req.body as { email: string; password: string };
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ message: 'Invalid credentials' });

const ok = await comparePassword(password, user.passwordHash);
if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

const token = jwt.sign({ id: user._id, username: user.username }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
return res.json({ accessToken: token, user: { id: user._id, username: user.username, email: user.email } });
};