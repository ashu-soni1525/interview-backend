const  superAdminService  = require("./admin.service ");

const AdminController = {
  // controller
// controller
registerAdmin: async (req, res, next) => {
  try {
    const admin = await superAdminService.registerAdmin({
      ...req.body,
    })

    return res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: admin,
    })
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "SOMETHING_WENT_WRONG",
      data: null,
    })
  }
},
}

module.exports = AdminController
