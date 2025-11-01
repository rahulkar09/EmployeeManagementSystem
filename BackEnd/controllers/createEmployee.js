const model = require("../models/employeeSchema")

exports.createEmployee = async(req,res)=>{

    try{
        const {name, email, phone, department ,salary} = req.body
        const response = await model.create({name, email, phone, department ,salary})
        

        res.status(200).json(
            {
                success:true,
                data:response,
                message: 'entry created successfully'
            }
        )
    }
    catch(err){
        console.log(err)
        res.status(500).json(
            {
                success:false,
                data: "Internal server error",
                message:err.message
            }
        )
    }
}