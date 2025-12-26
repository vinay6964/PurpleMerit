import { z } from 'zod';

export const job_create_schema = z.object({
  project_id: z.string().uuid(),
  request_id: z.string().min(6),
  payload: z.record(z.string(), z.any())
});

