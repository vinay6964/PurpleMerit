import { z } from 'zod';

export const register_schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  display_name: z.string().min(2)
});

export const login_schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const refresh_schema = z.object({
  refresh_token: z.string().min(10)
});

