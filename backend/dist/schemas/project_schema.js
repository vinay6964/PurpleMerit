"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.project_update_schema = exports.project_create_schema = void 0;
const zod_1 = require("zod");
exports.project_create_schema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    description: zod_1.z.string().optional(),
    workspace_id: zod_1.z.string().uuid()
});
exports.project_update_schema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    description: zod_1.z.string().optional()
});
