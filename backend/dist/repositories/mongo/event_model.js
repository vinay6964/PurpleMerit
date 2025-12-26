"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollabEventModel = void 0;
const mongoose_1 = require("mongoose");
const event_schema = new mongoose_1.Schema({
    workspace_id: { type: String, required: true, index: true },
    project_id: { type: String, required: true, index: true },
    user_id: { type: String, required: true },
    event_type: { type: String, required: true },
    payload: { type: Object, required: true }
}, { timestamps: { createdAt: 'created_at', updatedAt: false } });
exports.CollabEventModel = (0, mongoose_1.model)('collab_events', event_schema);
