import express from 'express';
import http from 'http';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';
import mongoose from 'mongoose';

import router from './routers/index';

const app = express();

app.use(cors({
  credentials: true,
}));

app.use(compression());
app.use(cookieParser());
app.use(bodyParser.json());

const server = http.createServer(app);
const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT || 8080}`);
});

const MONGO_URL = process.env.CONNECTION_STRING;

if (!MONGO_URL) {
  console.error('MongoDB connection string is not defined in the environment variables.');
  process.exit(1);
}

mongoose.Promise = Promise;
mongoose.connect(MONGO_URL);

mongoose.connection.on('error', (err: Error) => {
  console.error('MongoDB connection error:', err);
});

app.use('/api', router());