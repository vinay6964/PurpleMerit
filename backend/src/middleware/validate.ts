import { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';

export const validate_body =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'invalid_body', issues: parsed.error.issues });
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (req as any).validated_body = parsed.data;
    next();
  };

