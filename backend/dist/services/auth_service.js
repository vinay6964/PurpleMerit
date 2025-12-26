"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.revoke_refresh_token = exports.build_access_payload = exports.refresh_session = exports.login_user = exports.register_user = void 0;
const crypto_1 = require("crypto");
const data_source_1 = require("../config/data_source");
const UserEntity_1 = require("../repositories/entities/UserEntity");
const WorkspaceEntity_1 = require("../repositories/entities/WorkspaceEntity");
const WorkspaceMemberEntity_1 = require("../repositories/entities/WorkspaceMemberEntity");
const password_1 = require("../utils/password");
const token_1 = require("../utils/token");
const redis_1 = require("../config/redis");
const user_repo = data_source_1.app_data_source.getRepository(UserEntity_1.UserEntity);
const workspace_repo = data_source_1.app_data_source.getRepository(WorkspaceEntity_1.WorkspaceEntity);
const membership_repo = data_source_1.app_data_source.getRepository(WorkspaceMemberEntity_1.WorkspaceMemberEntity);
const build_role_payload = async (user_id) => {
    const memberships = await membership_repo.find({
        where: { user_id }
    });
    return memberships.map((item) => ({
        workspace_id: item.workspace_id,
        role: item.role
    }));
};
const persist_refresh_token = async (token_id, user_id) => {
    const ttl_seconds = 60 * 60 * 24 * 7;
    await redis_1.redis_client.set(`refresh:${token_id}`, user_id, 'EX', ttl_seconds);
};
const register_user = async (params) => {
    const existing = await user_repo.findOne({ where: { email: params.email } });
    if (existing) {
        throw new Error('email_in_use');
    }
    const password_hash = await (0, password_1.hash_password)(params.password);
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
    const access_token = (0, token_1.sign_access_token)({
        sub: user.id,
        email: user.email,
        roles
    });
    const refresh_payload = {
        sub: user.id,
        token_id: (0, crypto_1.randomUUID)()
    };
    const refresh_token = (0, token_1.sign_refresh_token)(refresh_payload);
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
exports.register_user = register_user;
const login_user = async (params) => {
    const user = await user_repo.findOne({ where: { email: params.email } });
    if (!user) {
        throw new Error('invalid_credentials');
    }
    const valid = await (0, password_1.verify_password)(params.password, user.password_hash);
    if (!valid) {
        throw new Error('invalid_credentials');
    }
    const roles = await build_role_payload(user.id);
    const access_token = (0, token_1.sign_access_token)({
        sub: user.id,
        email: user.email,
        roles
    });
    const refresh_payload = {
        sub: user.id,
        token_id: (0, crypto_1.randomUUID)()
    };
    const refresh_token = (0, token_1.sign_refresh_token)(refresh_payload);
    await persist_refresh_token(refresh_payload.token_id, user.id);
    return { user, tokens: { access_token, refresh_token }, roles };
};
exports.login_user = login_user;
const refresh_session = async (refresh_token) => {
    const payload = signable_refresh_to_payload(refresh_token);
    const existing = await redis_1.redis_client.get(`refresh:${payload.token_id}`);
    if (!existing || existing !== payload.sub) {
        throw new Error('refresh_revoked');
    }
    const access_payload = await (0, exports.build_access_payload)(payload.sub);
    const access_token = (0, token_1.sign_access_token)(access_payload);
    const next_refresh_payload = {
        sub: payload.sub,
        token_id: (0, crypto_1.randomUUID)()
    };
    const next_refresh_token = (0, token_1.sign_refresh_token)(next_refresh_payload);
    await persist_refresh_token(next_refresh_payload.token_id, payload.sub);
    await redis_1.redis_client.del(`refresh:${payload.token_id}`);
    return {
        access_token,
        refresh_token: next_refresh_token
    };
};
exports.refresh_session = refresh_session;
const signable_refresh_to_payload = (token) => {
    const payload = JSON.parse(JSON.stringify(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (0, token_1.verify_refresh_token)(token) || {}));
    if (!payload.sub || !payload.token_id) {
        throw new Error('invalid_refresh');
    }
    return { sub: payload.sub, token_id: payload.token_id };
};
const build_access_payload = async (user_id) => {
    const roles = await build_role_payload(user_id);
    const user = await user_repo.findOneByOrFail({ id: user_id });
    return { sub: user.id, email: user.email, roles };
};
exports.build_access_payload = build_access_payload;
const revoke_refresh_token = async (token_id) => {
    await redis_1.redis_client.del(`refresh:${token_id}`);
};
exports.revoke_refresh_token = revoke_refresh_token;
