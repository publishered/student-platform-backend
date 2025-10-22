import "dotenv/config"
import { defineConfig } from 'drizzle-kit'

if (!process.env.DB_HOST || !process.env.DB_USERNAME || !process.env.DB_NAME) {
   throw new Error("The required data for connecting to the DB is not specified in .env")
}

export default defineConfig({
	dialect: 'mysql',
	schema: './src/db/schema',
	out: './drizzle',
	dbCredentials: {
      host: process.env.DB_HOST,
      user: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD || undefined,
      database: process.env.DB_NAME
   },
})
