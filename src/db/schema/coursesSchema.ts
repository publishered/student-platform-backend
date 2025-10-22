import { sql } from 'drizzle-orm'
import { int, mysqlTable, text, timestamp, varchar } from 'drizzle-orm/mysql-core'
import { users } from './usersSchema'

export const courses = mysqlTable('courses', {
   id: int('id').autoincrement().primaryKey(),
   title: varchar('title', { length: 255 }).notNull(),
   description: text('description'),
   createdBy: varchar('created_by', { length: 36 }).notNull().references(() => users.id),
   createdAt: timestamp('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
})
