const model = require ("../models/employeeSchema")

exports.getemployee = async(req,res)=> {


    try{
    const {id} = req.params
    const employess = await model.findById({_id:id});

    res.status(200).json({
        success: true,
        data : employess,
        message : "Data fetched"
    })
}

catch(err) { 
    console.error(err)
          console.log(err)
          res.status(500)
          .json({
            success: false,
            error: err.message,
            message:"Server Error"
          })
}
}

exports.getAllEmployee = async(req,res)=>{
    try {
        const employees = await model.find()

        res.status(200).json({
        success: true,
        data : employees,
        message : "Data fetched"
    })


    }
    catch(err){
          console.error(err)
          console.log(err)
          res.status(500)
          .json({
            success: false,
            error: err.message,
            message:"Server Error"
          })
    }
}

