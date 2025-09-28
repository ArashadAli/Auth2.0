import { Router } from "express";
import { loginuser,signupuser,logoutuser,sendAuthorizedUser } from "../controllers/user.controler.js";
import { verifyJWT } from "../middlewares/Auth.middleware.js";
const router = Router()

router.get('/signup',signupuser)
router.get('/login',loginuser)

router.post('/signup',signupuser)
router.post('/login',loginuser)

//SECURE ROUTES CHECKS FOR USER AUTHORIZED OR NOT

router.get('/checkAuth',verifyJWT,sendAuthorizedUser)
router.post("/logout",verifyJWT,logoutuser)


export default router