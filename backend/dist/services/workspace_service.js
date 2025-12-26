"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.accept_invite = exports.update_member_role = exports.invite_user = exports.list_workspaces_for_user = exports.create_workspace = void 0;
const crypto_1 = require("crypto");
const typeorm_1 = require("typeorm");
const data_source_1 = require("../config/data_source");
const WorkspaceEntity_1 = require("../repositories/entities/WorkspaceEntity");
const WorkspaceMemberEntity_1 = require("../repositories/entities/WorkspaceMemberEntity");
const InviteEntity_1 = require("../repositories/entities/InviteEntity");
const workspace_repo = data_source_1.app_data_source.getRepository(WorkspaceEntity_1.WorkspaceEntity);
const membership_repo = data_source_1.app_data_source.getRepository(WorkspaceMemberEntity_1.WorkspaceMemberEntity);
const invite_repo = data_source_1.app_data_source.getRepository(InviteEntity_1.InviteEntity);
const create_workspace = async (owner_id, name) => {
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
exports.create_workspace = create_workspace;
const list_workspaces_for_user = async (user_id) => {
    const memberships = await membership_repo.find({
        where: { user_id }
    });
    const ids = memberships.map((item) => item.workspace_id);
    if (!ids.length)
        return [];
    return workspace_repo.findBy({ id: (0, typeorm_1.In)(ids) });
};
exports.list_workspaces_for_user = list_workspaces_for_user;
const invite_user = async (params) => {
    const token = (0, crypto_1.randomUUID)();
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
exports.invite_user = invite_user;
const update_member_role = async (params) => {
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
exports.update_member_role = update_member_role;
const accept_invite = async (token, user_id) => {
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
    invite.status = 'accepted';
    await invite_repo.save(invite);
    return membership;
};
exports.accept_invite = accept_invite;
