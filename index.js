import express from 'express'
import { configDotenv } from 'dotenv'
import userRouer from './src/routes/user.routes.js'
const app=express()

configDotenv()
const port=process.env.PORT
app.use(express.json())
app.use('/users',userRouer)

app.listen(port,()=>{
    console.log('listening to port '+port)
})