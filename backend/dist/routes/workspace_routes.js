"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const validate_1 = require("../middleware/validate");
const workspace_schema_1 = require("../schemas/workspace_schema");
const workspace_service_1 = require("../services/workspace_service");
const router = (0, express_1.Router)();
router.post('/', auth_1.auth_guard, (0, validate_1.validate_body)(workspace_schema_1.workspace_create_schema), async (req, res) => {
    const body = req
        .validated_body;
    const workspace = await (0, workspace_service_1.create_workspace)(req.auth_user.sub, body.name);
    res.status(201).json({ workspace });
});
router.get('/', auth_1.auth_guard, async (req, res) => {
    const workspaces = await (0, workspace_service_1.list_workspaces_for_user)(req.auth_user.sub);
    res.json({ workspaces });
});
router.post('/:workspace_id/invite', auth_1.auth_guard, (0, auth_1.role_guard)(['owner', 'collaborator']), (0, validate_1.validate_body)(workspace_schema_1.invite_schema), async (req, res) => {
    const body = req
        .validated_body;
    const invite = await (0, workspace_service_1.invite_user)({
        workspace_id: req.params.workspace_id,
        email: body.email,
        role: body.role
    });
    res.status(201).json({ invite });
});
router.post('/:workspace_id/members/:user_id/role', auth_1.auth_guard, (0, auth_1.role_guard)(['owner']), (0, validate_1.validate_body)(workspace_schema_1.role_update_schema), async (req, res) => {
    const body = req
        .validated_body;
    const membership = await (0, workspace_service_1.update_member_role)({
        workspace_id: req.params.workspace_id,
        user_id: req.params.user_id,
        role: body.role
    });
    res.json({ membership });
});
router.post('/invites/accept', auth_1.auth_guard, async (req, res) => {
    const { token } = req.body;
    try {
        const membership = await (0, workspace_service_1.accept_invite)(token, req.auth_user.sub);
        res.json({ membership });
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'accept_failed';
        res.status(400).json({ message });
    }
});
exports.default = router;
