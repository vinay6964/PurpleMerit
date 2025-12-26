import { Schema, model } from 'mongoose';

const job_log_schema = new Schema(
  {
    job_id: { type: String, required: true, index: true },
    status: { type: String, required: true },
    result: { type: Schema.Types.Mixed },
    error_reason: { type: String }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export const JobLogModel = model('job_logs', job_log_schema);

