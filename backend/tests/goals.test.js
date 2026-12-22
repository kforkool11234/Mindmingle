const request = require('supertest');
const app = require('../src/app');
const { connect, close, clear } = require('./testHelper');

const signup = async (email) => {
  const res = await request(app).post('/auth/signup').send({ name: 'Test User', email, password: 'password123' });
  return res.body.token;
};

describe('Goals & achievements', () => {
  let t1;
  let t2;

  beforeAll(connect);
  afterAll(close);
  beforeEach(async () => {
    await clear();
    t1 = await signup('a@example.com');
    t2 = await signup('b@example.com');
  });

  const create = (token, data = { title: 'Meditate', target: 2 }) =>
    request(app).post('/goals').set('Authorization', `Bearer ${token}`).send(data);

  it('requires auth', async () => {
    expect((await request(app).get('/goals')).status).toBe(401);
  });

  it('creates and lists own goals only', async () => {
    const res = await create(t1);
    expect(res.status).toBe(201);
    expect(res.body.goal).toMatchObject({ title: 'Meditate', target: 2, progress: 0, completed: false });
    const mine = await request(app).get('/goals').set('Authorization', `Bearer ${t1}`);
    const theirs = await request(app).get('/goals').set('Authorization', `Bearer ${t2}`);
    expect(mine.body.goals).toHaveLength(1);
    expect(theirs.body.goals).toHaveLength(0);
  });

  it('validates input', async () => {
    expect((await create(t1, { title: '', target: 0 })).status).toBe(400);
    expect((await create(t1, { title: 'x', target: 'abc' })).status).toBe(400);
  });

  it('increments progress up to the target', async () => {
    const { id } = (await create(t1)).body.goal;
    const inc = () => request(app).post(`/goals/${id}/progress`).set('Authorization', `Bearer ${t1}`);
    await inc();
    const second = await inc();
    expect(second.body.goal).toMatchObject({ progress: 2, completed: true });
    const third = await inc();
    expect(third.body.goal.progress).toBe(2);
  });

  it("cannot touch another user's goal; bad id → 400", async () => {
    const { id } = (await create(t1)).body.goal;
    expect((await request(app).post(`/goals/${id}/progress`).set('Authorization', `Bearer ${t2}`)).status).toBe(404);
    expect((await request(app).delete(`/goals/${id}`).set('Authorization', `Bearer ${t2}`)).status).toBe(404);
    expect((await request(app).delete('/goals/nope').set('Authorization', `Bearer ${t1}`)).status).toBe(400);
  });

  it('deletes a goal', async () => {
    const { id } = (await create(t1)).body.goal;
    expect((await request(app).delete(`/goals/${id}`).set('Authorization', `Bearer ${t1}`)).status).toBe(200);
  });

  it('unlocks achievements from mood and goal activity', async () => {
    const before = await request(app).get('/achievements').set('Authorization', `Bearer ${t1}`);
    expect(before.body.achievements.every((a) => !a.unlocked)).toBe(true);

    await request(app).post('/mood-tracking').set('Authorization', `Bearer ${t1}`).send({ mood: 'Happy' });
    const { id } = (await create(t1, { title: 'One', target: 1 })).body.goal;
    await request(app).post(`/goals/${id}/progress`).set('Authorization', `Bearer ${t1}`);

    const after = await request(app).get('/achievements').set('Authorization', `Bearer ${t1}`);
    const byId = Object.fromEntries(after.body.achievements.map((a) => [a.id, a.unlocked]));
    expect(byId).toEqual({ 'mindful-beginner': true, streak: false, 'wellness-champion': true });
    expect(after.body.streak).toBe(1);
  });
});
