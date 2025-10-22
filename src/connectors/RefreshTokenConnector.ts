import { eq } from 'drizzle-orm'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../db'
import { refreshTokens } from '../db/schema/refreshTokensSchema'

export class RefreshTokenConnector {
   private static instance: RefreshTokenConnector

   private constructor() {}

   static getInstance(): RefreshTokenConnector {
      if (!this.instance) {
         this.instance = new RefreshTokenConnector()
      }
      return this.instance
   }

	async create(userId: string, token: string) {
		await db.insert(refreshTokens).values({
			id: uuidv4(),
			userId,
			token,
		})
	}

	async find(token: string) {
		const result = await db
			.select()
			.from(refreshTokens)
			.where(eq(refreshTokens.token, token))
		return result[0] || null
	}

	async delete(token: string) {
		await db.delete(refreshTokens).where(eq(refreshTokens.token, token))
	}
}
