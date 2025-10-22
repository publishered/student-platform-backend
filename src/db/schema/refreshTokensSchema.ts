import { sql } from 'drizzle-orm'
import { mysqlTable, timestamp, varchar } from 'drizzle-orm/mysql-core'

export const refreshTokens = mysqlTable('refresh_tokens', {
	id: varchar('id', { length: 36 }).primaryKey(),
	userId: varchar('user_id', { length: 36 }).notNull(),
	token: varchar('token', { length: 400}).notNull().unique(),
	createdAt: timestamp('created_at').default(sql`CURRENT_TIMESTAMP`),
})
