import { NextFunction, Request, Response } from 'express';
import { verify_access_token } from '../utils/token';
import { WorkspaceRole } from '../repositories/entities/WorkspaceMemberEntity';

export const auth_guard = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
    const header = req.headers.authorization;
    if (!header) {
      res.status(401).json({ message: 'missing_token' });
      return;
    }
    const [, token] = header.split(' ');
    if (!token) {
      res.status(401).json({ message: 'invalid_token' });
      return;
    }
    try {
      const payload = verify_access_token(token);
      req.auth_user = payload;
      next();
    } catch {
      res.status(401).json({ message: 'unauthorized' });
    }
  };

export const role_guard =
  (allowed_roles: WorkspaceRole[]) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const workspace_id =
      req.params.workspace_id ||
      req.params.id ||
      req.query.workspace_id ||
      req.body.workspace_id;
    if (!workspace_id || !req.auth_user) {
      res.status(403).json({ message: 'forbidden' });
      return;
    }
    const role = req.auth_user.roles.find(
      (item) => item.workspace_id === workspace_id
    );
    if (!role || !allowed_roles.includes(role.role)) {
      res.status(403).json({ message: 'forbidden' });
      return;
    }
    next();
  };

