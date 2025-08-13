const User = require("../models/user.js");

module.exports.signupForm=(req, res) => {
    res.render("./users/signup.ejs");
}

module.exports.signup=async(req, res) => {
    try {
        let {username, email, password } = req.body;
        const newUser = new User({username, email});
        const registerUser = await User.register(newUser, password);
        req.logIn(registerUser,(err)=>{
        if(err){
            return next(err);
        }
         req.flash("success","Welcome to TravelGo!");
        res.redirect("/listings");
        });  
    } catch (error) {
        req.flash("error", error.message);
        res.render("./users/signup.ejs");
    }
}

module.exports.loginForm=(req, res) => {
    res.render("./users/login.ejs");
}

module.exports.login=async(req, res) => {
   req.flash("success","Logged in successfully!");
   let redirectUrl = res.locals.redirectUrl  || "/listings";
   res.redirect(redirectUrl);
}

module.exports.logout=(req,res,next) => {
    req.logout((err)=>{
        if(err){
            return next(err);
        }
    req.flash("success","Logged out successfully!");
    res.redirect("/listings");
    });
   
}
