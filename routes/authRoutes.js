const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const validate = require("../middleware/validate");
const { registerSchema } = require("../schema/authSchema");

router.post("/lib/register", validate(registerSchema), authController.registerLibrarian);
router.post("/user/register", validate(registerSchema), authController.createUser);
router.get("/users", authController.getUsers);

module.exports = router;

