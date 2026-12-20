const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("./schema.js");

module.exports.isLoggedin = (message = "You must be logged in") => {
    return (req, res, next) => {
        if (!req.isAuthenticated()) {
            req.session.redirectUrl = req.originalUrl;
            req.flash("error", message);
            return res.redirect("/login");
        }
        next();
    };
};

module.exports.saveRedirectUrl = (req, res, next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    } 
    next();
};

module.exports.isOwner = async(req, res, next )=>{
    let { id } = req.params;
    let listing = await Listing.findById(id);
     if(!listing.owner.equals(res.locals.currentUser.id)){
            req.flash("error", "You don't have authority to do that.");
            return res.redirect(`/listings/${id}`);
        }
    next();
}

module.exports.validateListing = (req, res, next)=>{
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else{
        next();
    }
};

module.exports.validateReview = (req, res, next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else{
        next();
    }
};

module.exports.isReviewAuthor = async(req, res, next )=>{
    let {id} = req.params;
    let { reviewId } = req.params;
    let review = await Review.findById(reviewId);
     if(!review.author.equals(res.locals.currentUser.id)){
            req.flash("error", "You did not create this review");
            return res.redirect(`/listings/${id}`);
        }
    next();
}