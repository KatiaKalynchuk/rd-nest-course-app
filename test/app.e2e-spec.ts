import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { mockCreateUser } from './test-data';

describe('PostsController (e2e)', () => {
  let app: INestApplication;
  let token: string;
  let dataSource: DataSource;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    dataSource = moduleFixture.get(DataSource);
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    await dataSource.query('TRUNCATE TABLE "users" RESTART IDENTITY CASCADE;');

    await request(app.getHttpServer()).post('/users').send(mockCreateUser);
    const res = await request(app.getHttpServer())
      .post('/auth/token')
      .send(mockCreateUser);
    token = res.body.accessToken;
  });

  it('/posts (POST) should create post', async () => {
    const response = await request(app.getHttpServer())
      .post('/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({ text: 'Hello e2e', userId: 1 });
    expect(response.status).toBe(201);
    expect(response.body.text).toBe('Hello e2e');
  });

  it('/posts (GET) should return posts', async () => {
    const response = await request(app.getHttpServer())
      .get('/posts')
      .set('Authorization', `Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.body.length).toBeGreaterThan(0);
  });

  afterAll(async () => {
    await app.close();
  });
});
