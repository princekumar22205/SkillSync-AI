const express = require("express")
const authController = require("../controller/auth.controller")
const authRouter = express.Router();
const authMiddleware = require("../middlewares/auth.middleware")

authRouter.post("/register",authController.register)
authRouter.post("/login",authController.login)
authRouter.get("/logout",authController.logout)
authRouter.get("/current",authMiddleware.authUser,authController.currentUser)



module.exports = authRouter;