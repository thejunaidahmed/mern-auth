import { Router } from "express";
import { getUserData, login, logout, signup } from "../controller/auth.controller.js";
import { upload } from "../middlewares/multer.js";
import { checkAuth } from "../middlewares/checkAuth.js";


const router = Router()


router.post("/signup", upload.single("profileImage"), signup)
router.post("/login", login)
router.post("/logout", logout)
router.get("/getUserData", checkAuth, getUserData)


export default router