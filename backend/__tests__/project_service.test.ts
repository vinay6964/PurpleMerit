import { app_data_source } from '../src/config/data_source';
import { register_user } from '../src/services/auth_service';
import { create_project, list_projects } from '../src/services/project_service';

describe('project_service', () => {
  beforeAll(async () => {
    if (!app_data_source.isInitialized) {
      await app_data_source.initialize();
    }
  });

  afterAll(async () => {
    if (app_data_source.isInitialized) {
      await app_data_source.destroy();
    }
  });

  it('creates and lists projects with cache', async () => {
    const email = `project${Date.now()}@example.com`;
    const reg = await register_user({
      email,
      password: 'password123',
      display_name: 'ProjectUser'
    });
    const workspace_id = reg.workspace.id;
    const project = await create_project({
      name: 'Demo Project',
      workspace_id,
      owner_id: reg.user.id
    });
    expect(project.id).toBeDefined();
    const projects = await list_projects(workspace_id);
    expect(projects.length).toBeGreaterThan(0);
  });
});

