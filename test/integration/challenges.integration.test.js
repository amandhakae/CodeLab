import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

vi.mock('../../src/modules/challenges/challenges.service.js', () => ({
  getAllChallenges: vi.fn(),
  getChallengeById: vi.fn(),
  createChallenge: vi.fn(),
  updateChallenge: vi.fn(),
  deleteChallenge: vi.fn(),
}));

import app from '../../app.js';

describe('API de desafios — escrita restrita a administradores', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('recusa POST /api/challenges sem sessão com 403', async () => {
    const res = await request(app).post('/api/challenges').send({ title: 'X' });
    expect(res.status).toBe(403);
    expect(res.body.message).toBe('Acesso restrito a administradores');
  });

  it('recusa PUT /api/challenges/:id sem sessão com 403', async () => {
    const res = await request(app).put('/api/challenges/1').send({ title: 'Y' });
    expect(res.status).toBe(403);
  });

  it('recusa DELETE /api/challenges/:id sem sessão com 403', async () => {
    const res = await request(app).delete('/api/challenges/1');
    expect(res.status).toBe(403);
  });
});
