"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.job_create_schema = void 0;
const zod_1 = require("zod");
exports.job_create_schema = zod_1.z.object({
    project_id: zod_1.z.string().uuid(),
    request_id: zod_1.z.string().min(6),
    payload: zod_1.z.record(zod_1.z.string(), zod_1.z.any())
});
