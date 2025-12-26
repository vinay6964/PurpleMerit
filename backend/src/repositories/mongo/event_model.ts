import { Schema, model } from 'mongoose';

const event_schema = new Schema(
  {
    workspace_id: { type: String, required: true, index: true },
    project_id: { type: String, required: true, index: true },
    user_id: { type: String, required: true },
    event_type: { type: String, required: true },
    payload: { type: Object, required: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

export const CollabEventModel = model('collab_events', event_schema);

