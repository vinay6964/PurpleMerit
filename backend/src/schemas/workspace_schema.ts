import { z } from 'zod';

export const workspace_create_schema = z.object({
  name: z.string().min(2)
});

export const invite_schema = z.object({
  email: z.string().email(),
  role: z.enum(['owner', 'collaborator', 'viewer'])
});

export const role_update_schema = z.object({
  role: z.enum(['owner', 'collaborator', 'viewer'])
});

