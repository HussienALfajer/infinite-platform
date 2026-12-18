import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { toNodeHandler } from 'better-auth/node';
import { AppModule } from './app.module.js';
import { auth } from './auth/auth.js';

async function bootstrap() {
  // Better Auth reads the raw body itself, so Nest's body parser is mounted after it.
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bodyParser: false });
  const express = app.getHttpAdapter().getInstance();
  express.all('/api/auth/{*any}', toNodeHandler(auth));
  app.useBodyParser('json', { limit: '1mb' });

  app.enableCors({ origin: [process.env.WEB_URL ?? 'http://localhost:3000'], credentials: true });
  app.setGlobalPrefix('v1', { exclude: ['api/auth/{*any}'] });
  app.enableShutdownHooks();

  const doc = SwaggerModule.createDocument(
    app,
    new DocumentBuilder().setTitle('Infinite API').setVersion('0.1').build(),
  );
  SwaggerModule.setup('docs', app, doc, { jsonDocumentUrl: 'docs/openapi.json' });

  const port = Number(process.env.API_PORT ?? 4000);
  await app.listen(port);
  console.log(`API listening on http://localhost:${port} (docs at /docs)`);
}

void bootstrap();
