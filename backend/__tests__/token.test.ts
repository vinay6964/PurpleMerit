import {
  sign_access_token,
  verify_access_token,
  sign_refresh_token,
  verify_refresh_token
} from '../src/utils/token';

describe('token utils', () => {
  it('creates and verifies access token', () => {
    const token = sign_access_token({
      sub: 'user-1',
      email: 'user@example.com',
      roles: []
    });
    const payload = verify_access_token(token);
    expect(payload.sub).toBe('user-1');
  });

  it('creates and verifies refresh token', () => {
    const token = sign_refresh_token({ sub: 'user-1', token_id: 'abc' });
    const payload = verify_refresh_token(token);
    expect(payload.token_id).toBe('abc');
  });
});

