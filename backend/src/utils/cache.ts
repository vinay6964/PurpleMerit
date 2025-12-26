import { redis_client } from '../config/redis';

export const cache_set_json = async (
  key: string,
  value: unknown,
  ttl_seconds: number
) => {
  await redis_client.set(key, JSON.stringify(value), 'EX', ttl_seconds);
};

export const cache_get_json = async <T>(key: string): Promise<T | null> => {
  const raw = await redis_client.get(key);
  return raw ? (JSON.parse(raw) as T) : null;
};

export const cache_delete = async (key: string) => {
  await redis_client.del(key);
};

