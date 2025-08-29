import express from 'express'
import env from 'dotenv'
import StudentRecord from './Routes/Student.route.js'
import Connect from './Database/connectDB.js'
env.config()
const app = express()
app.use(express.json())


const port = process.env.PORT || 5001

//use the Routes

app.use('/student', StudentRecord)


app.listen(port , ()=>{
    console.log("Server is started on ", port); 
})

//connect Database
Connect()