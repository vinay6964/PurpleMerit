"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const validate_1 = require("../middleware/validate");
const project_schema_1 = require("../schemas/project_schema");
const project_service_1 = require("../services/project_service");
const router = (0, express_1.Router)();
router.post('/', auth_1.auth_guard, (0, auth_1.role_guard)(['owner', 'collaborator']), (0, validate_1.validate_body)(project_schema_1.project_create_schema), async (req, res) => {
    const body = req
        .validated_body;
    const project = await (0, project_service_1.create_project)({
        name: body.name,
        description: body.description,
        workspace_id: body.workspace_id,
        owner_id: req.auth_user.sub
    });
    res.status(201).json({ project });
});
router.get('/', auth_1.auth_guard, async (req, res) => {
    const workspace_id = req.query.workspace_id ||
        req.body.workspace_id ||
        req.params.workspace_id;
    if (!workspace_id) {
        res.status(400).json({ message: 'workspace_id_required' });
        return;
    }
    const projects = await (0, project_service_1.list_projects)(workspace_id);
    res.json({ projects });
});
router.patch('/:project_id', auth_1.auth_guard, (0, auth_1.role_guard)(['owner', 'collaborator']), (0, validate_1.validate_body)(project_schema_1.project_update_schema), async (req, res) => {
    const body = req
        .validated_body;
    const project = await (0, project_service_1.update_project)(req.params.project_id, body);
    res.json({ project });
});
router.delete('/:project_id', auth_1.auth_guard, (0, auth_1.role_guard)(['owner']), async (req, res) => {
    await (0, project_service_1.delete_project)(req.params.project_id);
    res.status(204).send();
});
exports.default = router;
