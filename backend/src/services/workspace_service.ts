import { randomUUID } from 'crypto';
import { In } from 'typeorm';
import { app_data_source } from '../config/data_source';
import { WorkspaceEntity } from '../repositories/entities/WorkspaceEntity';
import { WorkspaceMemberEntity, WorkspaceRole } from '../repositories/entities/WorkspaceMemberEntity';
import { InviteEntity, InviteStatus } from '../repositories/entities/InviteEntity';

const workspace_repo = app_data_source.getRepository(WorkspaceEntity);
const membership_repo = app_data_source.getRepository(WorkspaceMemberEntity);
const invite_repo = app_data_source.getRepository(InviteEntity);

export const create_workspace = async (owner_id: string, name: string) => {
  const workspace = workspace_repo.create({ owner_id, name });
  await workspace_repo.save(workspace);
  const membership = membership_repo.create({
    user_id: owner_id,
    workspace_id: workspace.id,
    role: 'owner'
  });
  await membership_repo.save(membership);
  return workspace;
};

export const list_workspaces_for_user = async (user_id: string) => {
  const memberships = await membership_repo.find({
    where: { user_id }
  });
  const ids = memberships.map((item) => item.workspace_id);
  if (!ids.length) return [];
  return workspace_repo.findBy({ id: In(ids) });
};

export const invite_user = async (params: {
  workspace_id: string;
  email: string;
  role: WorkspaceRole;
}) => {
  const token = randomUUID();
  const expires_at = new Date(Date.now() + 1000 * 60 * 60 * 24);
  const invite = invite_repo.create({
    workspace_id: params.workspace_id,
    email: params.email,
    role: params.role,
    token,
    status: 'pending',
    expires_at
  });
  await invite_repo.save(invite);
  return invite;
};

export const update_member_role = async (params: {
  workspace_id: string;
  user_id: string;
  role: WorkspaceRole;
}) => {
  const membership = await membership_repo.findOne({
    where: {
      workspace_id: params.workspace_id,
      user_id: params.user_id
    }
  });
  if (!membership) {
    throw new Error('membership_not_found');
  }
  membership.role = params.role;
  await membership_repo.save(membership);
  return membership;
};

export const accept_invite = async (token: string, user_id: string) => {
  const invite = await invite_repo.findOne({ where: { token } });
  if (!invite) {
    throw new Error('invite_not_found');
  }
  if (invite.status !== 'pending' || invite.expires_at < new Date()) {
    throw new Error('invite_invalid');
  }
  const membership = membership_repo.create({
    user_id,
    workspace_id: invite.workspace_id,
    role: invite.role
  });
  await membership_repo.save(membership);
  invite.status = 'accepted' as InviteStatus;
  await invite_repo.save(invite);
  return membership;
};

