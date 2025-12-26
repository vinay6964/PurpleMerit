import { z } from 'zod';

export const project_create_schema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  workspace_id: z.string().uuid()
});

export const project_update_schema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional()
});

