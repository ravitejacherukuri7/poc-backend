import 'dotenv/config';

export const env = {
PORT: parseInt(process.env.PORT || '4000', 10),
MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/bookverse',
JWT_SECRET: process.env.JWT_SECRET || 'dev_secret',
JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '1d',
NODE_ENV: process.env.NODE_ENV || 'development',
};