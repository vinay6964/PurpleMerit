import { Router } from 'express';
import { auth_guard, role_guard } from '../middleware/auth';
import { validate_body } from '../middleware/validate';
import {
  project_create_schema,
  project_update_schema
} from '../schemas/project_schema';
import {
  create_project,
  delete_project,
  list_projects,
  update_project
} from '../services/project_service';

const router = Router();

router.post(
  '/',
  auth_guard,
  role_guard(['owner', 'collaborator']),
  validate_body(project_create_schema),
  async (req, res) => {
    const body = (req as unknown as { validated_body: typeof req.body })
      .validated_body;
    const project = await create_project({
      name: body.name,
      description: body.description,
      workspace_id: body.workspace_id,
      owner_id: req.auth_user!.sub
    });
    res.status(201).json({ project });
  }
);

router.get('/', auth_guard, async (req, res) => {
  const workspace_id =
    (req.query.workspace_id as string) ||
    (req.body.workspace_id as string) ||
    (req.params.workspace_id as string);
  if (!workspace_id) {
    res.status(400).json({ message: 'workspace_id_required' });
    return;
  }
  const projects = await list_projects(workspace_id);
  res.json({ projects });
});

router.patch(
  '/:project_id',
  auth_guard,
  role_guard(['owner', 'collaborator']),
  validate_body(project_update_schema),
  async (req, res) => {
    const body = (req as unknown as { validated_body: typeof req.body })
      .validated_body;
    const project = await update_project(req.params.project_id, body);
    res.json({ project });
  }
);

router.delete(
  '/:project_id',
  auth_guard,
  role_guard(['owner']),
  async (req, res) => {
    await delete_project(req.params.project_id);
    res.status(204).send();
  }
);

export default router;

