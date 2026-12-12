import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import routes from './routes/index.js';
import init from './init.js';

const production = process.env.NODE_ENV === 'production' || process.argv.includes('--production');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/', routes);

if (production) {
  const build = fileURLToPath(new URL('../frontend/build/', import.meta.url));
  app.use(express.static(build));
  app.get('/{*splat}', (_, res) => res.sendFile(path.join(build, 'index.html')));
} else {
  app.get('/', (_, res) => res.send('init server'));
}

if (!process.env.MONGO_URL) throw new Error('MONGO_URL is required');
mongoose.set('strictQuery', true);
await mongoose.connect(process.env.MONGO_URL);
await init();

const port = process.env.PORT || 4001;
app.listen(port, () => console.log(`listening on ${port}`));
