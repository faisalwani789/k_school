import express from 'express'
import { configDotenv } from 'dotenv'
const app=express()
const port=process.env.PORT

app.listen(port,()=>{
    console.log('listening to port '+port)
})