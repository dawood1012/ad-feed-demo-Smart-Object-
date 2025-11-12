const path = require('path');
const dotenv = require('dotenv');

const envFilePath = path.resolve(process.cwd(), '.env');
dotenv.config({ path: envFilePath });

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 4000,
  CLIENT_URLS: (process.env.CLIENT_URLS || 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  MONGODB_URI:
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ad-feed-demo',
  JWT_SECRET: process.env.JWT_SECRET || 'super-secret-change-me',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  WHATSAPP_WEBHOOK_URL: process.env.WHATSAPP_WEBHOOK_URL || '',
  META_GRAPH_WEBHOOK_URL: process.env.META_GRAPH_WEBHOOK_URL || '',
  STORAGE_PROVIDER: process.env.STORAGE_PROVIDER || 'local',
  AWS_S3_BUCKET: process.env.AWS_S3_BUCKET || '',
  AWS_REGION: process.env.AWS_REGION || '',
  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID || '',
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY || '',
  SMTP_HOST: process.env.SMTP_HOST || '',
  SMTP_PORT: process.env.SMTP_PORT
    ? parseInt(process.env.SMTP_PORT, 10)
    : 587,
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASS: process.env.SMTP_PASS || '',
  EMAIL_FROM: process.env.EMAIL_FROM || 'no-reply@adfeed.demo',
  EMAIL_VERIFICATION_URL:
    process.env.EMAIL_VERIFICATION_URL ||
    'http://localhost:4000/auth/verify-email',
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || '',
};

module.exports = { env };

