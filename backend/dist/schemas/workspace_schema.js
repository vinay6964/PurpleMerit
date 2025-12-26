"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.role_update_schema = exports.invite_schema = exports.workspace_create_schema = void 0;
const zod_1 = require("zod");
exports.workspace_create_schema = zod_1.z.object({
    name: zod_1.z.string().min(2)
});
exports.invite_schema = zod_1.z.object({
    email: zod_1.z.string().email(),
    role: zod_1.z.enum(['owner', 'collaborator', 'viewer'])
});
exports.role_update_schema = zod_1.z.object({
    role: zod_1.z.enum(['owner', 'collaborator', 'viewer'])
});
