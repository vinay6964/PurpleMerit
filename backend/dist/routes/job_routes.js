"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const validate_1 = require("../middleware/validate");
const job_schema_1 = require("../schemas/job_schema");
const job_service_1 = require("../services/job_service");
const router = (0, express_1.Router)();
router.post('/', auth_1.auth_guard, (0, validate_1.validate_body)(job_schema_1.job_create_schema), async (req, res) => {
    const body = req.validated_body;
    try {
        const job = await (0, job_service_1.enqueue_job)({
            request_id: body.request_id,
            project_id: body.project_id,
            payload: body.payload,
            requester_id: req.auth_user.sub
        });
        res.status(202).json({ job });
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'job_enqueue_failed';
        res.status(400).json({ message });
    }
});
router.get('/:job_id', auth_1.auth_guard, async (req, res) => {
    try {
        const data = await (0, job_service_1.get_job)(req.params.job_id);
        res.json(data);
    }
    catch {
        res.status(404).json({ message: 'job_not_found' });
    }
});
exports.default = router;
