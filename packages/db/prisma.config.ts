import 'dotenv/config';
import { config } from 'dotenv';
import { defineConfig, env } from 'prisma/config';

// Load the monorepo root .env as well (packages/db is two levels down).
config({ path: '../../.env' });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: env('DATABASE_URL') },
});
