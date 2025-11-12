const dayjs = () => new Date().toISOString();

function formatMessage(level, message, meta) {
  const metaString = meta
    ? typeof meta === 'string'
      ? meta
      : JSON.stringify(meta, null, 2)
    : '';
  return `[${dayjs()}] [${level.toUpperCase()}] ${message}${
    metaString ? ` | ${metaString}` : ''
  }`;
}

const logger = {
  info(message, meta) {
    console.log(formatMessage('info', message, meta));
  },
  warn(message, meta) {
    console.warn(formatMessage('warn', message, meta));
  },
  error(message, meta) {
    console.error(formatMessage('error', message, meta));
  },
  debug(message, meta) {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(formatMessage('debug', message, meta));
    }
  },
};

module.exports = { logger };

