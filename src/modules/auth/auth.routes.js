import express from "express"
import {registerUser, loginUser} from "./auth.controller.js"
import {registerSchema, loginSchema} from "./auth.validation.js"
import validate from "../../middleware/validate.js"

const router = express.Router()

router.get("/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Auth routes are working",
  });
});

router.post("/register", validate(registerSchema), registerUser)

router.post("/login", validate(loginSchema),loginUser)
export default router