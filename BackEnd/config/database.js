const mongoose = require("mongoose");

const mongoDbrl = process.env.DATABASE_URL

const dbConnect = ()=> {
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser : true,
        useUnifiedTopology : true,
    })
    .then(()=>{
        console.log("DB connected successfully")
    })
    .catch((err)=>{
        console.log("DB connection failed", err)
    })
}

module.exports = dbConnect; 