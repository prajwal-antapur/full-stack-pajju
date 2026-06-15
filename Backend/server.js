const express=require("express")
const mongoose= require("mongoose") 
var cors = require('cors')

require("dotenv").config()  

const app=express()
app.use(cors())
const port=process.env.PORT ;

const {createacc,loginacc} = require("./controllers/user")
const {createnotebook,gettallnotebooks,updatenotebook,deletenotebook} = require("./controllers/notebook")
const authcheck = require("./middlewere/auth")
app.use(express.json())


mongoose.connect(process.env.MONGODB_URI)
.then((r)=>{
  console.log("db is connected")
  app.listen(port,()=>{
  console.log(`server is running port number ${port}`)
})

})  
.catch((e)=>{
  console.log(e.message)
}) 


// app.get("/login",(req,res)=>{res.send("login calling")}) 

app.post("/create",createacc)
app.post("/login",loginacc)


app.post("/notes/create", authcheck, createnotebook)
app.get("/notes/all", authcheck, gettallnotebooks)
app.put("/notes/:id", updatenotebook)
app.delete("/notes/delete/:id", deletenotebook)