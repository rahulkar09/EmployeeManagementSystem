const express = require("express")
const router = express.Router()

const {createEmployee} = require("../controllers/createEmployee")
const {deleteEmployee} = require ("../controllers/deleteEmployee")
const {updateEmployee}  = require("../controllers/updateEmployee")
const {getemployee , getAllEmployee} = require("../controllers/getEmployee")

router.get("/test", (req,res)=>{
    res.send("get all data");
})
router.post("/create" , createEmployee)
router.delete("/delete/:id", deleteEmployee)
router.put("/update/:id", updateEmployee)
router.get("/fetch/:id" , getemployee )
router.get("/fetchAll" , getAllEmployee)



module.exports = router