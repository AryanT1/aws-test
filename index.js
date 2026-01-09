import express from "express"

const app = express()

app.get('/', (req,res)=>{
    res.json({message:"hey everyone from aws server"})
})

app.listen(process.env.PORT || 8000 , ()=>{
    console.log("server started")
})