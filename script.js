const express = require('express')
const app = express()
const userRoutes = require('./routes/userRoutes')
const createMatch = require('./routes/organizerRoute')
const bodyParser = require('body-parser')
const connectdb = require('./database_connect/connectdb')
require('dotenv').config();
app.use(bodyParser.json())



app.get('/',(req,res)=>{
    res.send("home page")
})

app.use('/user',userRoutes)
app.use('/createMatch',createMatch)




connectdb().then(()=>{
console.log("Connected to database server...")
app.listen(process.env.PORT || 3000,()=>{
    console.log("listening on port 3000")
})
})


// connectdb().then(() => {
//   console.log("connected to server ......");
//   app.listen(3000, () => {
//     console.log("server started.....");
//   });