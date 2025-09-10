import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../app.module';
import { TypeOrmModule } from '@nestjs/typeorm';

describe('Notebooks e2e', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [
        AppModule,
        TypeOrmModule.forRoot({
          type: 'sqlite',
          database: ':memory:',
          entities: [__dirname + '/../**/*.entity{.ts,.js}'],
          synchronize: true,
        }),
      ],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => await app.close());

  it('/notebooks (POST + GET)', async () => {
    const dto = { marca: 'HP', modelo: 'X' };
    await request(app.getHttpServer()).post('/notebooks').send(dto).expect(201);
    const res = await request(app.getHttpServer()).get('/notebooks').expect(200);
    expect(res.body.length).toBeGreaterThanOrEqual(1);
  });
});
