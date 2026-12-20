const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user.js");


router.get("/signup", userController.renderSignupForm);

router.post("/signup",
    wrapAsync(userController.uploadSignupUser)
);

router.get("/login", userController.renderLoginForm);

router.post("/login",
    saveRedirectUrl, 
    passport.authenticate('local',{
        failureRedirect: '/login', 
        failureFlash: true
    }),
    userController.uploadLogin
);

router.get("/logout", userController.logoutRequest);
    
module.exports = router;