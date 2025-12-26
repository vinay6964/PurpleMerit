import jwt, { Secret } from 'jsonwebtoken';
import { env_config } from '../config/env';
import { WorkspaceRole } from '../repositories/entities/WorkspaceMemberEntity';

export type AccessTokenPayload = {
  sub: string;
  email: string;
  roles: Array<{ workspace_id: string; role: WorkspaceRole }>;
};

export type RefreshTokenPayload = {
  sub: string;
  token_id: string;
};

export const sign_access_token = (payload: AccessTokenPayload) =>
  jwt.sign(payload as object, env_config.jwt_secret as Secret, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expiresIn: env_config.access_token_ttl as any
  }) as string;

export const sign_refresh_token = (payload: RefreshTokenPayload) =>
  jwt.sign(payload as object, env_config.refresh_secret as Secret, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expiresIn: env_config.refresh_token_ttl as any
  }) as string;

export const verify_access_token = (token: string) =>
  jwt.verify(token, env_config.jwt_secret as Secret) as AccessTokenPayload;

export const verify_refresh_token = (token: string) =>
  jwt.verify(token, env_config.refresh_secret as Secret) as RefreshTokenPayload;

