import { Router } from 'express';
import { validate_body } from '../middleware/validate';
import {
  login_schema,
  refresh_schema,
  register_schema
} from '../schemas/auth_schema';
import {
  register_user,
  login_user,
  refresh_session
} from '../services/auth_service';
import { auth_guard } from '../middleware/auth';

const router = Router();

router.post('/register', validate_body(register_schema), async (req, res) => {
  const body = (req as unknown as { validated_body: typeof req.body }).validated_body;
  try {
    const result = await register_user(body);
    res.status(201).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'register_failed';
    res.status(400).json({ message });
  }
});

router.post('/login', validate_body(login_schema), async (req, res) => {
  const body = (req as unknown as { validated_body: typeof req.body }).validated_body;
  try {
    const result = await login_user(body);
    res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'login_failed';
    res.status(401).json({ message });
  }
});

router.post('/refresh', validate_body(refresh_schema), async (req, res) => {
  const body = (req as unknown as { validated_body: typeof req.body }).validated_body;
  try {
    const result = await refresh_session(body.refresh_token);
    res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'refresh_failed';
    res.status(401).json({ message });
  }
});

router.get('/me', auth_guard, async (req, res) => {
  res.json({ user: req.auth_user });
});

export default router;

