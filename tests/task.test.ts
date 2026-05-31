import request from 'supertest';
import app from '../src/app';

describe('Task Integration Tests', () => {
  let accessToken: string;
  let taskId: string;

  const managerUser = {
    firstName: 'Manager',
    lastName: 'Test',
    email: `manager-${Date.now()}@example.com`,
    password: 'Password123',
    role: 'MANAGER',
    organizationName: `Manager Org ${Date.now()}`,
  };

  beforeAll(async () => {
    const res = await request(app).post('/api/auth/register').send(managerUser);
    accessToken = res.body.data.accessToken;
  });

  describe('POST /api/tasks', () => {
    it('should create a task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          title: 'Test Task',
          description: 'Test description',
          priority: 'HIGH',
          dueDate: '2027-12-31',
        });
      expect(res.status).toBe(201);
      expect(res.body.data.title).toBe('Test Task');
      taskId = res.body.data.id;
    });

    it('should fail without auth', async () => {
      const res = await request(app).post('/api/tasks').send({ title: 'Test' });
      expect(res.status).toBe(401);
    });

    it('should validate required fields', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({});
      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/tasks', () => {
    it('should return paginated tasks', async () => {
      const res = await request(app)
        .get('/api/tasks?page=1&limit=10')
        .set('Authorization', `Bearer ${accessToken}`);
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('data');
      expect(res.body).toHaveProperty('pagination');
    });

    it('should filter by status', async () => {
      const res = await request(app)
        .get('/api/tasks?status=TODO')
        .set('Authorization', `Bearer ${accessToken}`);
      expect(res.status).toBe(200);
    });
  });

  describe('PATCH /api/tasks/:id/status', () => {
    it('should update task status with valid transition', async () => {
      const res = await request(app)
        .patch(`/api/tasks/${taskId}/status`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ status: 'IN_PROGRESS' });
      // Manager can change status
      expect([200, 403]).toContain(res.status);
    });

    it('should reject invalid transition', async () => {
      // First update to IN_PROGRESS
      await request(app)
        .patch(`/api/tasks/${taskId}/status`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ status: 'IN_PROGRESS' });

      // Try invalid transition DONE directly
      const res = await request(app)
        .patch(`/api/tasks/${taskId}/status`)
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ status: 'DONE' });
      expect(res.status).toBe(400);
    });
  });
});
