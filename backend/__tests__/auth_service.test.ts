import { app_data_source } from '../src/config/data_source';
import { register_user, login_user } from '../src/services/auth_service';

describe('auth_service', () => {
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

  it('registers and logs in a user', async () => {
    const email = `test${Date.now()}@example.com`;
    const reg = await register_user({
      email,
      password: 'password123',
      display_name: 'Tester'
    });
    expect(reg.tokens.access_token).toBeDefined();
    const login = await login_user({ email, password: 'password123' });
    expect(login.tokens.access_token).toBeDefined();
    expect(login.roles.length).toBeGreaterThan(0);
  });
});

