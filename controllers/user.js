const User = require("../models/user");

module.exports.renderSignupForm = (req, res)=>{
    res.render("users/signup.ejs");
}

module.exports.uploadSignupUser = async(req, res)=>{
    try{
    let {username, email, password}= req.body;
    const newUser = new User({email, username});
    let registeredUser = await User.register(newUser, password);
    req.login( registeredUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "Welcome to Stayora");
        res.redirect("/listings");
    })
    } catch(e){
        req.flash("error", e.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginForm = (req, res)=>{
    res.render("users/login.ejs");
}

module.exports.uploadLogin = async(req, res)=>{
        req.flash("success", "Welcome to Stayora. You are loggedin");
        if(res.locals.redirectUrl){
        res.redirect(res.locals.redirectUrl);
        } else{
            res.redirect("/listings");
        }
}

module.exports.logoutRequest = (req, res, next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "You have been logged out!");
        res.redirect("/listings");
    })
}