const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const { env } = require('./config/env');
const { notFound, errorHandler } = require('./middleware/error');
const authRoutes = require('./routes/auth');
const adRoutes = require('./routes/ads');

const app = express();

const corsOptions = {
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }
    if (env.CLIENT_URLS.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
};

app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  '/uploads',
  express.static(path.resolve(process.cwd(), 'uploads'), {
    maxAge: '7d',
  })
);

app.get('/health', (req, res) => {
  res.json({ success: true, status: 'ok' });
});

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'AdFeed API is running',
    version: '1.0.0',
    docs: 'https://github.com/your-org/adfeed-demo',
  });
});

app.use('/auth', authRoutes);
app.use('/ads', adRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;

