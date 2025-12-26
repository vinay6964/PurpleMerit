"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bullmq_1 = require("bullmq");
const JobEntity_1 = require("../repositories/entities/JobEntity");
const data_source_1 = require("../config/data_source");
const env_1 = require("../config/env");
const job_log_model_1 = require("../repositories/mongo/job_log_model");
const logger_1 = require("../config/logger");
const mongo_1 = require("../config/mongo");
const redis_url = new URL(env_1.env_config.redis_url);
const connection = {
    host: redis_url.hostname,
    port: Number(redis_url.port || 6379),
    password: redis_url.password || undefined
};
const write_log = async (doc) => {
    await job_log_model_1.JobLogModel.create(doc);
};
const run_worker = async () => {
    if (!data_source_1.app_data_source.isInitialized) {
        await data_source_1.app_data_source.initialize();
    }
    await (0, mongo_1.connect_mongo)();
    const worker = new bullmq_1.Worker('collab_jobs', async (job) => {
        const job_repo = data_source_1.app_data_source.getRepository(JobEntity_1.JobEntity);
        const job_entity = await job_repo.findOneByOrFail({ id: job.data.job_id });
        job_entity.status = 'running';
        job_entity.retry_count = job.attemptsMade;
        await job_repo.save(job_entity);
        await write_log({
            job_id: job_entity.id,
            status: 'running'
        });
        try {
            const result = {
                echo: job.data.payload,
                completed_at: new Date().toISOString()
            };
            job_entity.status = 'completed';
            job_entity.result = JSON.stringify(result);
            await job_repo.save(job_entity);
            await write_log({
                job_id: job_entity.id,
                status: 'completed',
                result
            });
            return result;
        }
        catch (err) {
            const message = err instanceof Error ? err.message : 'job_failed';
            job_entity.status = 'failed';
            job_entity.error_reason = message;
            job_entity.retry_count = job.attemptsMade;
            await job_repo.save(job_entity);
            await write_log({
                job_id: job_entity.id,
                status: 'failed',
                error_reason: message
            });
            throw err;
        }
    }, { connection });
    worker.on('failed', (job, err) => {
        logger_1.app_logger.error({ job_id: job?.id, err }, 'job_failed');
    });
    worker.on('completed', (job) => {
        logger_1.app_logger.info({ job_id: job.id }, 'job_completed');
    });
};
run_worker().catch((err) => {
    logger_1.app_logger.error({ err }, 'worker_start_failed');
    process.exit(1);
});
