import { describe, it, expect } from 'jest';

describe('GET /api/floors/{floor}', () => {
  it('should return 404 for non-existent floor', async () => {
    // RED: 失敗するテスト
    expect(true).toBe(false);
  });
});
