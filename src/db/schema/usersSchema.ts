import { sql } from 'drizzle-orm'
import { boolean, mysqlTable, timestamp, varchar } from 'drizzle-orm/mysql-core'

export const users = mysqlTable('users', {
	id: varchar('id', { length: 36 }).primaryKey(),
	email: varchar('email', { length: 255 }).notNull().unique(),
	password: varchar('password', { length: 255 }).notNull(),
	role: varchar('role', { length: 50 }).notNull(),
   firstName: varchar('first_name', { length: 100 }).notNull(),
   lastName: varchar('last_name', { length: 100 }).notNull(),
	isApproved: boolean('is_approved').default(false),
	createdAt: timestamp('created_at').default(sql`CURRENT_TIMESTAMP`),
})
