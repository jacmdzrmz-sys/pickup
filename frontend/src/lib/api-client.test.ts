import { apiClient } from './api-client';

describe('apiClient', () => {
  it('uses the production site by default', () => {
    const baseURL = (apiClient as any).client.defaults.baseURL;

    expect(baseURL).toBe('https://evanstondinks.app');
  });
});
