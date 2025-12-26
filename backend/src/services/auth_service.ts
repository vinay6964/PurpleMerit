import { randomUUID } from 'crypto';
import { app_data_source } from '../config/data_source';
import { UserEntity } from '../repositories/entities/UserEntity';
import { WorkspaceEntity } from '../repositories/entities/WorkspaceEntity';
import {
  WorkspaceMemberEntity,
  WorkspaceRole
} from '../repositories/entities/WorkspaceMemberEntity';
import { hash_password, verify_password } from '../utils/password';
import {
  sign_access_token,
  sign_refresh_token,
  verify_refresh_token,
  AccessTokenPayload,
  RefreshTokenPayload
} from '../utils/token';
import { redis_client } from '../config/redis';
import { env_config } from '../config/env';

const user_repo = app_data_source.getRepository(UserEntity);
const workspace_repo = app_data_source.getRepository(WorkspaceEntity);
const membership_repo = app_data_source.getRepository(WorkspaceMemberEntity);

const build_role_payload = async (user_id: string) => {
  const memberships = await membership_repo.find({
    where: { user_id }
  });
  return memberships.map((item) => ({
    workspace_id: item.workspace_id,
    role: item.role as WorkspaceRole
  }));
};

const persist_refresh_token = async (
  token_id: string,
  user_id: string
) => {
  const ttl_seconds = 60 * 60 * 24 * 7;
  await redis_client.set(`refresh:${token_id}`, user_id, 'EX', ttl_seconds);
};

export const register_user = async (params: {
  email: string;
  password: string;
  display_name: string;
}) => {
  const existing = await user_repo.findOne({ where: { email: params.email } });
  if (existing) {
    throw new Error('email_in_use');
  }
  const password_hash = await hash_password(params.password);
  const user = user_repo.create({
    email: params.email,
    password_hash,
    display_name: params.display_name
  });
  await user_repo.save(user);

  const workspace = workspace_repo.create({
    name: `${params.display_name} workspace`,
    owner_id: user.id
  });
  await workspace_repo.save(workspace);

  const membership = membership_repo.create({
    user_id: user.id,
    workspace_id: workspace.id,
    role: 'owner'
  });
  await membership_repo.save(membership);

  const roles = await build_role_payload(user.id);
  const access_token = sign_access_token({
    sub: user.id,
    email: user.email,
    roles
  });
  const refresh_payload: RefreshTokenPayload = {
    sub: user.id,
    token_id: randomUUID()
  };
  const refresh_token = sign_refresh_token(refresh_payload);
  await persist_refresh_token(refresh_payload.token_id, user.id);

  return {
    user,
    workspace,
    tokens: {
      access_token,
      refresh_token
    }
  };
};

export const login_user = async (params: {
  email: string;
  password: string;
}) => {
  const user = await user_repo.findOne({ where: { email: params.email } });
  if (!user) {
    throw new Error('invalid_credentials');
  }
  const valid = await verify_password(params.password, user.password_hash);
  if (!valid) {
    throw new Error('invalid_credentials');
  }
  const roles = await build_role_payload(user.id);
  const access_token = sign_access_token({
    sub: user.id,
    email: user.email,
    roles
  });
  const refresh_payload: RefreshTokenPayload = {
    sub: user.id,
    token_id: randomUUID()
  };
  const refresh_token = sign_refresh_token(refresh_payload);
  await persist_refresh_token(refresh_payload.token_id, user.id);
  return { user, tokens: { access_token, refresh_token }, roles };
};

export const refresh_session = async (refresh_token: string) => {
  const payload = signable_refresh_to_payload(refresh_token);
  const existing = await redis_client.get(`refresh:${payload.token_id}`);
  if (!existing || existing !== payload.sub) {
    throw new Error('refresh_revoked');
  }
  const access_payload = await build_access_payload(payload.sub);
  const access_token = sign_access_token(access_payload);
  const next_refresh_payload: RefreshTokenPayload = {
    sub: payload.sub,
    token_id: randomUUID()
  };
  const next_refresh_token = sign_refresh_token(next_refresh_payload);
  await persist_refresh_token(next_refresh_payload.token_id, payload.sub);
  await redis_client.del(`refresh:${payload.token_id}`);
  return {
    access_token,
    refresh_token: next_refresh_token
  };
};

const signable_refresh_to_payload = (token: string): RefreshTokenPayload => {
  const payload = JSON.parse(
    JSON.stringify(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (verify_refresh_token(token) as any) || {}
    )
  ) as RefreshTokenPayload & { exp?: number; iat?: number };
  if (!payload.sub || !payload.token_id) {
    throw new Error('invalid_refresh');
  }
  return { sub: payload.sub, token_id: payload.token_id };
};

export const build_access_payload = async (
  user_id: string
): Promise<AccessTokenPayload> => {
  const roles = await build_role_payload(user_id);
  const user = await user_repo.findOneByOrFail({ id: user_id });
  return { sub: user.id, email: user.email, roles };
};

export const revoke_refresh_token = async (token_id: string) => {
  await redis_client.del(`refresh:${token_id}`);
};

