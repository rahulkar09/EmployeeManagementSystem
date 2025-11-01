const model = require('../models/employeeSchema')

exports.deleteEmployee = async(req,res)=> {

    try{
        const {id} = req.params
         await model.findByIdAndDelete(id)

        res.json({
            success:true,
            message: "Todo Deleted"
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