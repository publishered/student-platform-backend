import { and, eq, ne, or, sql } from 'drizzle-orm'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../db'
import { users } from '../db/schema/usersSchema'
import { CreateUserInput, UserRole } from '../types'

export class UserConnector {
   private static instance: UserConnector

   private constructor() {}

   static getInstance(): UserConnector {
      if (!this.instance) {
         this.instance = new UserConnector()
      }
      return this.instance
   }

	async findByEmail(email: string) {
		const result = await db.select().from(users).where(eq(users.email, email))
		return result[0] || null
	}

   async create(data: CreateUserInput & { role: string }) {
      await db.insert(users).values({
         ...data,
         id: uuidv4(),
      })
      return data
   }

	async findById(id: string) {
		const result = await db.select().from(users).where(eq(users.id, id))
		return result[0] || null
	}

	async getUnapprovedTeachers() {
		const result = await db
			.select()
			.from(users)
			.where(and(eq(users.role, UserRole.TEACHER), eq(users.isApproved, false)))

		return result
	}

	async approveTeacher(id: string) {
		await db.update(users).set({ isApproved: true }).where(eq(users.id, id))
	}

   async searchUsers(search: string) {
      const searchLower = search ? search.toLowerCase() : ''

      const where = and(
         search ?
         or(
            sql`LOWER(${users.firstName}) LIKE ${'%' + searchLower + '%'}`,
            sql`LOWER(${users.lastName}) LIKE ${'%' + searchLower + '%'}`,
            sql`LOWER(${users.email}) LIKE ${'%' + searchLower + '%'}`
         ): undefined,
         ne(users.role, 'admin')
      )

      return db.select().from(users).where(where)
   }

   async deleteUserById(id: string) {
      await db.delete(users).where(eq(users.id, id))
   }

   async updateUserNames(id: string, firstName: string, lastName: string) {
      await db
         .update(users)
         .set({ firstName, lastName })
         .where(eq(users.id, id))
   }
}