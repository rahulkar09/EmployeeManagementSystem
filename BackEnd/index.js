const express = require('express');
const app = express()

require("dotenv").config()

const PORT = process.env.PORT || 5000
app.use(express.json())

const cors = require("cors")
app.use(cors())

const route = require("./route/routes")
app.use("/api/employees", route)

app.listen(PORT, ()=>{
    console.log(`Server started at ${PORT}`)
})


const dbConnect = require("./config/database")
dbConnect()


app.get("/", (req,res)=>{
    res.send(`<h1>hii</h1>`)
})
