import { db } from '..'
import { stocks } from '../schema'

await db.insert(stocks).values([
	{
		ticker: 'BBCA',
		name: 'Bank Central Asia',
		sector: 'Financials',
		industry: 'Banks',
	},

	{
		ticker: 'BBRI',
		name: 'Bank Rakyat Indonesia',
		sector: 'Financials',
		industry: 'Banks',
	},

	{
		ticker: 'BMRI',
		name: 'Bank Mandiri',
		sector: 'Financials',
		industry: 'Banks',
	},

	{
		ticker: 'TLKM',
		name: 'Telkom Indonesia',
		sector: 'Technology',
		industry: 'Telecommunication',
	},

	{
		ticker: 'ASII',
		name: 'Astra International',
		sector: 'Industrials',
		industry: 'Conglomerates',
	},
])
