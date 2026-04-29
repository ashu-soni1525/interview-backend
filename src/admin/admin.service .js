// service
const bcrypt = require("bcrypt")
const userModel = require("./admin.schema")

const AdminService = {

registerAdmin: async ({ name, email, password, phone }) => {
  const duplicateQuery = [{ email }]

  if (phone) {
    duplicateQuery.push({ phone })
  }

  // duplicate check
  const existingAdmin = await userModel.findOne({
    $or: duplicateQuery,
  })

  if (existingAdmin) {
    const err = new Error("ADMIN_ALREADY_EXISTS")
    err.statusCode = 409
    throw err
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  let admin

  try {
    admin = await userModel.create({
      name,
      email,
      phone: phone || null,
      password: hashedPassword,
      role: "ADMIN", 
      isActive: true,
    })

    if (!admin) {
      const err = new Error("ADMIN_CREATION_FAILED")
      err.statusCode = 500
      throw err
    }
  } catch (error) {
    console.error("Error creating admin:", error)
    if (admin?._id) {
      await userModel.findByIdAndDelete(admin._id)
    }

    throw error
  }

  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    phone: admin.phone,
    role: admin.role,
  }
},
}

module.exports = AdminService