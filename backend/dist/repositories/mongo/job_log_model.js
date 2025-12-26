"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobLogModel = void 0;
const mongoose_1 = require("mongoose");
const job_log_schema = new mongoose_1.Schema({
    job_id: { type: String, required: true, index: true },
    status: { type: String, required: true },
    result: { type: mongoose_1.Schema.Types.Mixed },
    error_reason: { type: String }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });
exports.JobLogModel = (0, mongoose_1.model)('job_logs', job_log_schema);
