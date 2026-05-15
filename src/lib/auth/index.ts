import bcrypt from 'bcrypt'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { tanstackStartCookies } from 'better-auth/tanstack-start'
import { db } from '../db'
import * as schema from '../db/schema'
import { env } from '../utils/env'

export const auth = betterAuth({
	appName: 'market-gate',
	baseURL: env.BETTER_AUTH_URL,
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, {
		provider: 'pg',
		usePlural: true,
		schema,
	}),
	user: {
		additionalFields: {
			role: {
				type: 'string',
				required: true,
				defaultValue: 'user',
			},
		},
	},
	emailAndPassword: {
		enabled: true,
		autoSignIn: false,
		password: {
			hash: async (password) =>
				await bcrypt.hash(password, Number(env.BCRYPT_ROUNDS)),
			verify: async ({ hash, password }) =>
				await bcrypt.compare(password, hash),
		},
	},
	advanced: {
		database: {
			generateId: 'uuid',
		},
		ipAddress: {
			ipAddressHeaders: ['x-forwarded-for', 'x-real-ip', 'x-client-ip'],
		},
	},
	plugins: [tanstackStartCookies()],
})
