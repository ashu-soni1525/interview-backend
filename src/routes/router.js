const express = require('express')
const router = express.Router()

const authentication = require('../admin/admin.route')



router.use('/user', authentication )


module.exports = router
