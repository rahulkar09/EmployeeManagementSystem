const model = require("../models/employeeSchema");

exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params; 
    const { name, email, phone, department, salary } = req.body;

    const response = await model.findByIdAndUpdate(
      id, 
      { name, email, phone, department, salary },
      { new: true } 
    );

    res.status(200).json({
      success: true,
      data: response,
      message: "Update Successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message,
      message: "Server Error",
    });
  }
};
