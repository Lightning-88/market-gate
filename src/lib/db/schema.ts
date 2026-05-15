import { relations } from 'drizzle-orm'
import {
	boolean,
	index,
	integer,
	jsonb,
	numeric,
	pgEnum,
	pgTable,
	text,
	timestamp,
	unique,
	uuid,
	varchar,
} from 'drizzle-orm/pg-core'

export const signalEnum = pgEnum('signal', [
	'STRONG_BUY',
	'BUY',
	'WAIT',
	'AVOID',
])

export const roleEnum = pgEnum('role', ['user', 'admin'])

export const users = pgTable('users', {
	id: uuid('id').defaultRandom().primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	emailVerified: boolean('email_verified').default(false).notNull(),
	image: text('image'),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at')
		.defaultNow()
		.$onUpdate(() => new Date())
		.notNull(),
	role: roleEnum('role').default('user').notNull(),
})

export const sessions = pgTable(
	'sessions',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		expiresAt: timestamp('expires_at').notNull(),
		token: text('token').notNull().unique(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedAt: timestamp('updated_at')
			.$onUpdate(() => new Date())
			.notNull(),
		ipAddress: text('ip_address'),
		userAgent: text('user_agent'),
		userId: uuid('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
	},
	(table) => [index('sessions_userId_idx').on(table.userId)],
)

export const accounts = pgTable(
	'accounts',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		accountId: text('account_id').notNull(),
		providerId: text('provider_id').notNull(),
		userId: uuid('user_id')
			.notNull()
			.references(() => users.id, { onDelete: 'cascade' }),
		accessToken: text('access_token'),
		refreshToken: text('refresh_token'),
		idToken: text('id_token'),
		accessTokenExpiresAt: timestamp('access_token_expires_at'),
		refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
		scope: text('scope'),
		password: text('password'),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedAt: timestamp('updated_at')
			.$onUpdate(() => new Date())
			.notNull(),
	},
	(table) => [index('accounts_userId_idx').on(table.userId)],
)

export const verifications = pgTable(
	'verifications',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		identifier: text('identifier').notNull(),
		value: text('value').notNull(),
		expiresAt: timestamp('expires_at').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedAt: timestamp('updated_at')
			.defaultNow()
			.$onUpdate(() => new Date())
			.notNull(),
	},
	(table) => [index('verifications_identifier_idx').on(table.identifier)],
)

export const stocks = pgTable('stocks', {
	id: uuid('id').defaultRandom().primaryKey(),
	ticker: varchar('ticker', {
		length: 10,
	})
		.notNull()
		.unique(),
	name: text('name').notNull(),
	sector: text('sector'),
	industry: text('industry'),
	isActive: boolean('is_active').notNull().default(true),
	createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const analyses = pgTable(
	'analyses',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		stockId: uuid('stock_id')
			.notNull()
			.references(() => stocks.id),
		finalScore: integer('final_score').notNull(),
		signal: signalEnum('signal').notNull(),
		technicalScore: integer('technical_score'),
		fundamentalScore: integer('fundamental_score'),
		sentimentScore: integer('sentiment_score'),
		moneyFlowScore: integer('money_flow_score'),
		riskScore: integer('risk_score'),
		supportScore: integer('support_score'),
		trendScore: integer('trend_score'),
		macroScore: integer('macro_score'),
		entryPrice: numeric('entry_price', { precision: 12, scale: 2 }),
		stopLoss: numeric('stop_loss'),
		takeProfit: numeric('take_profit'),
		riskRewardRatio: numeric('risk_reward_ratio'),
		explanation: jsonb('explanation'),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedAt: timestamp('updated_at')
			.defaultNow()
			.$onUpdate(() => new Date())
			.notNull(),
	},
	(table) => [index('analyses_stock_idx').on(table.stockId)],
)

export const watchlists = pgTable(
	'watchlists',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		userId: uuid('user_id')
			.notNull()
			.references(() => users.id),
		stockId: uuid('stock_id')
			.notNull()
			.references(() => stocks.id),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [unique().on(table.userId, table.stockId)],
)

export const usersRelations = relations(users, ({ many }) => ({
	sessions: many(sessions),
	accounts: many(accounts),
	watchlists: many(watchlists),
}))

export const sessionsRelations = relations(sessions, ({ one }) => ({
	users: one(users, {
		fields: [sessions.userId],
		references: [users.id],
	}),
}))

export const accountsRelations = relations(accounts, ({ one }) => ({
	users: one(users, {
		fields: [accounts.userId],
		references: [users.id],
	}),
}))

export const stocksRelations = relations(stocks, ({ many }) => ({
	stocks: many(analyses),
}))

export const analysesRelations = relations(analyses, ({ one }) => ({
	analyses: one(stocks, {
		fields: [analyses.stockId],
		references: [stocks.id],
	}),
}))

export const watchlistsRelations = relations(watchlists, ({ one }) => ({
	watchlists: one(users, {
		fields: [watchlists.userId],
		references: [users.id],
	}),
}))
