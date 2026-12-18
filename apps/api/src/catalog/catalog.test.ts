import 'reflect-metadata';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';
import type { INestApplication } from '@nestjs/common';

// Integration test against the seeded dev database (pnpm infra:up && pnpm db:seed).
const hasDb = !!process.env.DATABASE_URL;

describe.skipIf(!hasDb)('catalog API', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('v1');
    await app.init();
  });
  afterAll(() => app?.close());

  it('lists categories as a tree with counts', async () => {
    const res = await request(app.getHttpServer()).get('/v1/catalog/categories').expect(200);
    const solar = res.body.find((c: { slug: string }) => c.slug === 'solar');
    expect(solar.children.map((c: { slug: string }) => c.slug)).toEqual([
      'inverters',
      'batteries',
      'panels',
    ]);
    expect(solar.productCount).toBe(20);
  });

  it('never exposes hidden prices', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/catalog/products/inverter-6000')
      .expect(200);
    expect(res.body.price).toEqual({
      mode: 'ask_price',
      currency: 'USD',
      amount: null,
      compareAt: null,
    });
    expect(JSON.stringify(res.body)).not.toContain('315');
    expect(res.body).not.toHaveProperty('internalPrice');
    expect(res.body).not.toHaveProperty('reviewNotes');
  });

  it('converts prices to the requested currency', async () => {
    const res = await request(app.getHttpServer())
      .get('/v1/catalog/products/inverter-2500?currency=SYP')
      .expect(200);
    expect(res.body.price.currency).toBe('SYP');
    expect(res.body.price.amount).toBe('29400'); // 185 × 158.5 = 29322.5, rounded up to 100
  });
});
