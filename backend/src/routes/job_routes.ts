import { Router } from 'express';
import { auth_guard } from '../middleware/auth';
import { validate_body } from '../middleware/validate';
import { job_create_schema } from '../schemas/job_schema';
import { enqueue_job, get_job } from '../services/job_service';

const router = Router();

router.post('/', auth_guard, validate_body(job_create_schema), async (req, res) => {
  const body = (req as unknown as { validated_body: typeof req.body }).validated_body;
  try {
    const job = await enqueue_job({
      request_id: body.request_id,
      project_id: body.project_id,
      payload: body.payload,
      requester_id: req.auth_user!.sub
    });
    res.status(202).json({ job });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'job_enqueue_failed';
    res.status(400).json({ message });
  }
});

router.get('/:job_id', auth_guard, async (req, res) => {
  try {
    const data = await get_job(req.params.job_id);
    res.json(data);
  } catch {
    res.status(404).json({ message: 'job_not_found' });
  }
});

export default router;

