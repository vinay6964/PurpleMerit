import Redis, { Redis as RedisType } from 'ioredis';
import RedisMock from 'ioredis-mock';
import { env_config } from './env';
import { app_logger } from './logger';

const build_client = (): RedisType => {
  if (process.env.NODE_ENV === 'test') {
    // ioredis-mock does not expose the same type, cast to align
    return new (RedisMock as unknown as typeof Redis)();
  }
  return new Redis(env_config.redis_url);
};

export const redis_client = build_client();
export const redis_pub = build_client();
export const redis_sub = build_client();

const wire_redis_logging = (client: RedisType) => {
  client.on('error', (err) => app_logger.error({ err }, 'redis_error'));
};

wire_redis_logging(redis_client);
wire_redis_logging(redis_pub);
wire_redis_logging(redis_sub);

