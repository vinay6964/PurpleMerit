import { Router } from 'express';
import { auth_guard, role_guard } from '../middleware/auth';
import { validate_body } from '../middleware/validate';
import {
  workspace_create_schema,
  invite_schema,
  role_update_schema
} from '../schemas/workspace_schema';
import {
  create_workspace,
  invite_user,
  list_workspaces_for_user,
  update_member_role,
  accept_invite
} from '../services/workspace_service';

const router = Router();

router.post(
  '/',
  auth_guard,
  validate_body(workspace_create_schema),
  async (req, res) => {
    const body = (req as unknown as { validated_body: typeof req.body })
      .validated_body;
    const workspace = await create_workspace(req.auth_user!.sub, body.name);
    res.status(201).json({ workspace });
  }
);

router.get('/', auth_guard, async (req, res) => {
  const workspaces = await list_workspaces_for_user(req.auth_user!.sub);
  res.json({ workspaces });
});

router.post(
  '/:workspace_id/invite',
  auth_guard,
  role_guard(['owner', 'collaborator']),
  validate_body(invite_schema),
  async (req, res) => {
    const body = (req as unknown as { validated_body: typeof req.body })
      .validated_body;
    const invite = await invite_user({
      workspace_id: req.params.workspace_id,
      email: body.email,
      role: body.role
    });
    res.status(201).json({ invite });
  }
);

router.post(
  '/:workspace_id/members/:user_id/role',
  auth_guard,
  role_guard(['owner']),
  validate_body(role_update_schema),
  async (req, res) => {
    const body = (req as unknown as { validated_body: typeof req.body })
      .validated_body;
    const membership = await update_member_role({
      workspace_id: req.params.workspace_id,
      user_id: req.params.user_id,
      role: body.role
    });
    res.json({ membership });
  }
);

router.post('/invites/accept', auth_guard, async (req, res) => {
  const { token } = req.body;
  try {
    const membership = await accept_invite(token, req.auth_user!.sub);
    res.json({ membership });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'accept_failed';
    res.status(400).json({ message });
  }
});

export default router;

