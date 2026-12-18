import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { CatalogController } from './catalog/catalog.controller.js';
import { CatalogService } from './catalog/catalog.service.js';
import { HealthController } from './health/health.controller.js';
import { PrismaService } from './prisma.service.js';

@Module({
  imports: [ThrottlerModule.forRoot([{ ttl: 60_000, limit: 300 }])],
  controllers: [HealthController, CatalogController],
  providers: [PrismaService, CatalogService, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
