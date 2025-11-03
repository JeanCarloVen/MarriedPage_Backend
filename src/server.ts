import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { corsConfig } from './config/cors'
import { connectBDD } from './config/db'
import confirmationRoutes from './routes/confirmationRoutes'

dotenv.config()

connectBDD() // Se conecta a la bdd antes de que empiece la app

const app = express()
app.use(cors(corsConfig))

app.use(express.json())

// Routes
app.use('/api/confirmations', 
  confirmationRoutes
)

export default app