const path = require('path');
const fs = require('fs');
const { env } = require('../config/env');

function ensureUploadsDir() {
  const dir = path.resolve(process.cwd(), 'uploads');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function toPublicUrl(filename) {
  return `/uploads/${filename}`;
}

module.exports = {
  ensureUploadsDir,
  toPublicUrl,
  storageProvider: env.STORAGE_PROVIDER,
};

