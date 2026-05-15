export const PERMISSIONS = {
	ANALYZE_STOCK: 'stock.analyze',

	WATCHLIST_CREATE: 'watchlist.create',

	WATCHLIST_UPDATE: 'watchlist.update',

	WATCHLIST_DELETE: 'watchlist.delete',

	ANALYSIS_SAVE: 'analysis.save',

	ADMIN_ACCESS: 'admin.access',

	STOCK_MANAGE: 'stock.manage',
} as const

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]
