import { env } from './config/env';
import { connectMongo } from './db/mongo';
import { createApp } from './app';

const start = async () => {
await connectMongo();
const app = createApp();
app.listen(env.PORT, () => console.log(`Server running on http://localhost:${env.PORT}`));
};

start().catch((e) => {
console.error(e);
process.exit(1);
});