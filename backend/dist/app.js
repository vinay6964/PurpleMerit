"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.build_app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const env_1 = require("./config/env");
const auth_routes_1 = __importDefault(require("./routes/auth_routes"));
const workspace_routes_1 = __importDefault(require("./routes/workspace_routes"));
const project_routes_1 = __importDefault(require("./routes/project_routes"));
const job_routes_1 = __importDefault(require("./routes/job_routes"));
const health_routes_1 = __importDefault(require("./routes/health_routes"));
const swagger_1 = require("./docs/swagger");
const error_handler_1 = require("./middleware/error_handler");
const feature_flags_1 = require("./config/feature_flags");
const prom_client_1 = require("prom-client");
const build_app = () => {
    const app = (0, express_1.default)();
    const registry = new prom_client_1.Registry();
    if (feature_flags_1.feature_flags.enable_metrics) {
        (0, prom_client_1.collectDefaultMetrics)({ register: registry });
    }
    app.use((0, cors_1.default)({
        origin: env_1.env_config.cors_origins,
        credentials: true
    }));
    app.use((0, helmet_1.default)());
    app.use(express_1.default.json());
    app.use((0, cookie_parser_1.default)());
    app.use((0, express_rate_limit_1.default)({
        windowMs: env_1.env_config.rate_limit_window_ms,
        limit: env_1.env_config.rate_limit_max,
        standardHeaders: true,
        legacyHeaders: false
    }));
    app.use(env_1.env_config.api_prefix + '/auth', auth_routes_1.default);
    app.use(env_1.env_config.api_prefix + '/workspaces', workspace_routes_1.default);
    app.use(env_1.env_config.api_prefix + '/projects', project_routes_1.default);
    app.use(env_1.env_config.api_prefix + '/jobs', job_routes_1.default);
    app.use(env_1.env_config.api_prefix, health_routes_1.default);
    app.use(env_1.env_config.api_prefix + '/docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swagger_spec));
    app.get(env_1.env_config.api_prefix + '/metrics', async (_req, res) => {
        if (!feature_flags_1.feature_flags.enable_metrics) {
            res.status(404).send();
            return;
        }
        res.set('Content-Type', registry.contentType);
        res.send(await registry.metrics());
    });
    app.use(error_handler_1.error_handler);
    return app;
};
exports.build_app = build_app;
