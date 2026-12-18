import { createPrismaClient } from '@infinite/db';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

/**
 * Better Auth base (docs/21 §12). Google sign-in is enabled when its credentials are set.
 * WhatsApp OTP and admin 2FA are added in later stages.
 */
export const auth = betterAuth({
  basePath: '/api/auth',
  baseURL: process.env.API_URL ?? 'http://localhost:4000',
  secret: process.env.BETTER_AUTH_SECRET,
  database: prismaAdapter(createPrismaClient(), { provider: 'postgresql' }),
  trustedOrigins: [process.env.WEB_URL ?? 'http://localhost:3000'],
  user: {
    additionalFields: {
      locale: { type: 'string', defaultValue: 'ar', input: true },
    },
  },
  socialProviders:
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        }
      : {},
});
