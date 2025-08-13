const express = require("express");
const router = express.Router();
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const { signup, signupForm, loginForm, login, logout } = require("../controllers/userController.js");

router.get("/signup", signupForm)

router.post("/signup",signup)

router.get("/login",loginForm)

router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),login)

router.get("/logout", logout)

module.exports=router

