import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { env_config } from './config/env';
import auth_routes from './routes/auth_routes';
import workspace_routes from './routes/workspace_routes';
import project_routes from './routes/project_routes';
import job_routes from './routes/job_routes';
import health_routes from './routes/health_routes';
import { swagger_spec } from './docs/swagger';
import { error_handler } from './middleware/error_handler';
import { feature_flags } from './config/feature_flags';
import { collectDefaultMetrics, Registry } from 'prom-client';

export const build_app = () => {
  const app = express();
  const registry = new Registry();
  if (feature_flags.enable_metrics) {
    collectDefaultMetrics({ register: registry });
  }

  app.use(
    cors({
      origin: env_config.cors_origins,
      credentials: true
    })
  );
  app.use(helmet());
  app.use(express.json());
  app.use(cookieParser());
  app.use(
    rateLimit({
      windowMs: env_config.rate_limit_window_ms,
      limit: env_config.rate_limit_max,
      standardHeaders: true,
      legacyHeaders: false
    })
  );

  app.use(env_config.api_prefix + '/auth', auth_routes);
  app.use(env_config.api_prefix + '/workspaces', workspace_routes);
  app.use(env_config.api_prefix + '/projects', project_routes);
  app.use(env_config.api_prefix + '/jobs', job_routes);
  app.use(env_config.api_prefix, health_routes);
  app.use(env_config.api_prefix + '/docs', swaggerUi.serve, swaggerUi.setup(swagger_spec));

  app.get(env_config.api_prefix + '/metrics', async (_req, res) => {
    if (!feature_flags.enable_metrics) {
      res.status(404).send();
      return;
    }
    res.set('Content-Type', registry.contentType);
    res.send(await registry.metrics());
  });

  app.use(error_handler);
  return app;
};

