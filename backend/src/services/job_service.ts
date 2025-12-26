import { Queue } from 'bullmq';
import { app_data_source } from '../config/data_source';
import { JobEntity } from '../repositories/entities/JobEntity';
import { env_config } from '../config/env';
import { JobLogModel } from '../repositories/mongo/job_log_model';

const redis_url = new URL(env_config.redis_url);

export const job_queue = new Queue('collab_jobs', {
  connection: {
    host: redis_url.hostname,
    port: Number(redis_url.port || 6379),
    password: redis_url.password || undefined
  }
});

const job_repo = app_data_source.getRepository(JobEntity);

export const enqueue_job = async (params: {
  request_id: string;
  project_id: string;
  requester_id: string;
  payload: Record<string, unknown>;
}) => {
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
  await job_queue.add(
    'execute',
    {
      job_id: job.id,
      project_id: params.project_id,
      payload: params.payload,
      requester_id: params.requester_id
    },
    {
      jobId: job.id,
      attempts: env_config.feature_flags.enable_job_retry ? 3 : 1,
      backoff: { type: 'exponential', delay: 5000 }
    }
  );
  return job;
};

export const get_job = async (job_id: string) => {
  const job = await job_repo.findOneByOrFail({ id: job_id });
  const logs = await JobLogModel.find({ job_id }).sort({ created_at: -1 });
  return { job, logs };
};

