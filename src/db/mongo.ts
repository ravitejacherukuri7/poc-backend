import mongoose from 'mongoose';
import { env } from '../config/env';

export const connectMongo = async () => {
await mongoose.connect(env.MONGODB_URI);
mongoose.connection.on('connected', () => {
console.log('Mongo connected');
});
mongoose.connection.on('error', (err) => {
console.error('Mongo error', err);
});
};