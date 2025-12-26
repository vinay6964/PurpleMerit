import pino from 'pino';

const is_dev = process.env.NODE_ENV !== 'production';

export const app_logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: is_dev
    ? {
        target: 'pino-pretty',
        options: { colorize: true, translateTime: true }
      }
    : undefined
});

