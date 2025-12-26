import { AccessTokenPayload } from '../utils/token';

declare global {
  namespace Express {
    interface Request {
      auth_user?: AccessTokenPayload;
    }
  }
}

export {};

