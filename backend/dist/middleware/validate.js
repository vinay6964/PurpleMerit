"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate_body = void 0;
const validate_body = (schema) => (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ message: 'invalid_body', issues: parsed.error.issues });
        return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    req.validated_body = parsed.data;
    next();
};
exports.validate_body = validate_body;
