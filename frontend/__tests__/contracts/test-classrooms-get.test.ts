import { describe, it, expect } from 'jest';

describe('GET /api/classrooms/{id}', () => {
  it('should return 404 for unknown classroom id', async () => {
    // RED: 失敗するテスト
    expect(true).toBe(false);
  });
});
