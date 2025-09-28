import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import dbconnection from './dbconnection.js'
import cookieParser from 'cookie-parser'
dotenv.config({
    path:'.env'
})
const server = express();
server.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
server.use(express.urlencoded({extended:true}))
server.use(express.json())
server.use(cookieParser())


//IMPORT THE ROLE BASED ROUTE
import userRouter from './Routes/user.routes.js'
server.use('/users',userRouter)
dbconnection()
.then(() => {
    server.listen(process.env.PORT,() => {
    console.log(`http://localhost:${process.env.PORT}`)
})
})
.catch((error) => {
    console.log("mongodb connection error : ",error)
})