import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import errorHandler from './middlewares/errorHandler'
import authRoutes from './routes/authRoutes'
import courseRoutes from './routes/courseRoutes'
import userRoutes from './routes/userRoutes'

import 'dotenv/config'
const port = process.env.PORT || 3000

const app = express()

app.use(
	cors({
		origin: process.env.FRONTEND_URL,
		credentials: true,
	})
)

app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRoutes)
app.use('/users', userRoutes)
app.use('/courses', courseRoutes)

app.use(errorHandler)

app.get('/', (_, res) => {
	res.send('Server is running')
})

app.listen(port, () => {
	console.log(`Server running on port ${port}`)
})
