import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

// Load the monorepo root .env (packages/db is two levels down). CI sets variables directly.
config({ path: '../../.env', quiet: true });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // `prisma generate` does not need a database; migrate commands fail clearly when it is unset.
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
