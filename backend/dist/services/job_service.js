"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.get_job = exports.enqueue_job = exports.job_queue = void 0;
const bullmq_1 = require("bullmq");
const data_source_1 = require("../config/data_source");
const JobEntity_1 = require("../repositories/entities/JobEntity");
const env_1 = require("../config/env");
const job_log_model_1 = require("../repositories/mongo/job_log_model");
const redis_url = new URL(env_1.env_config.redis_url);
exports.job_queue = new bullmq_1.Queue('collab_jobs', {
    connection: {
        host: redis_url.hostname,
        port: Number(redis_url.port || 6379),
        password: redis_url.password || undefined
    }
});
const job_repo = data_source_1.app_data_source.getRepository(JobEntity_1.JobEntity);
const enqueue_job = async (params) => {
    const existing = await job_repo.findOne({
        where: { request_id: params.request_id }
    });
    if (existing) {
        return existing;
    }
    const job = job_repo.create({
        request_id: params.request_id,
        project_id: params.project_id,
        requester_id: params.requester_id,
        payload: JSON.stringify(params.payload),
        status: 'pending',
        retry_count: 0
    });
    await job_repo.save(job);
    await exports.job_queue.add('execute', {
        job_id: job.id,
        project_id: params.project_id,
        payload: params.payload,
        requester_id: params.requester_id
    }, {
        jobId: job.id,
        attempts: env_1.env_config.feature_flags.enable_job_retry ? 3 : 1,
        backoff: { type: 'exponential', delay: 5000 }
    });
    return job;
};
exports.enqueue_job = enqueue_job;
const get_job = async (job_id) => {
    const job = await job_repo.findOneByOrFail({ id: job_id });
    const logs = await job_log_model_1.JobLogModel.find({ job_id }).sort({ created_at: -1 });
    return { job, logs };
};
exports.get_job = get_job;
