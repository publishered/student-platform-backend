import 'dotenv/config'
import { drizzle } from "drizzle-orm/mysql2"
import mysql from "mysql2"
import * as refreshTokens from './schema/refreshTokensSchema'
import * as users from './schema/usersSchema'

export const pool = mysql.createPool({
   host: process.env.DB_HOST,
   user: process.env.DB_USERNAME,
   password: process.env.DB_PASSWORD,
   database: process.env.DB_NAME
})

export const db = drizzle(pool, {
   mode: "default",
   schema: {
      ...users,
      ...refreshTokens,
   },
})