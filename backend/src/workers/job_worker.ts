import { Worker } from 'bullmq';
import { JobEntity } from '../repositories/entities/JobEntity';
import { app_data_source } from '../config/data_source';
import { env_config } from '../config/env';
import { JobLogModel } from '../repositories/mongo/job_log_model';
import { app_logger } from '../config/logger';
import { connect_mongo } from '../config/mongo';

const redis_url = new URL(env_config.redis_url);

const connection = {
  host: redis_url.hostname,
  port: Number(redis_url.port || 6379),
  password: redis_url.password || undefined
};

const write_log = async (doc: Record<string, unknown>) => {
  await (JobLogModel as unknown as {
    create: (payload: Record<string, unknown>) => Promise<unknown>;
  }).create(doc);
};

const run_worker = async () => {
  if (!app_data_source.isInitialized) {
    await app_data_source.initialize();
  }
  await connect_mongo();

  const worker = new Worker(
    'collab_jobs',
    async (job) => {
      const job_repo = app_data_source.getRepository(JobEntity);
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
      } catch (err) {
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
    },
    { connection }
  );

  worker.on('failed', (job, err) => {
    app_logger.error({ job_id: job?.id, err }, 'job_failed');
  });

  worker.on('completed', (job) => {
    app_logger.info({ job_id: job.id }, 'job_completed');
  });
};

run_worker().catch((err) => {
  app_logger.error({ err }, 'worker_start_failed');
  process.exit(1);
});

