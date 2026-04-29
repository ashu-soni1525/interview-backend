

const express = require("express");
const router = express.Router();

const { registerAdmin } = require("./admin.controller");
const {   authenticate, authorizeRoles } = require("../middelware/auth.middleware");

// Only admin can create another admin
router.post(
   "/register",registerAdmin
);
module.exports = router;