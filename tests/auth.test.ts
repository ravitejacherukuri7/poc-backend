import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import { createApp } from '../src/app';
import { env } from '../src/config/env';

let mongod: MongoMemoryServer;
let app: ReturnType<typeof createApp>;

beforeAll(async () => {
mongod = await MongoMemoryServer.create();
await mongoose.connect(mongod.getUri());
app = createApp();
});

afterAll(async () => {
await mongoose.disconnect();
await mongod.stop();
});

describe('Auth flows', () => {
it('signs up and logs in', async () => {
const signup = await request(app)
.post('/api/auth/signup')
.send({ username: 'booklover21', email: 'booklover@example.com', password: 'CleanCode#123' })
.expect(201);

expect(signup.body).toHaveProperty('id');

const login = await request(app)
.post('/api/auth/login')
.send({ email: 'booklover@example.com', password: 'CleanCode#123' })
.expect(200);

expect(login.body).toHaveProperty('accessToken');
});
});