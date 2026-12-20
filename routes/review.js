const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedin, isReviewAuthor} = require("../middleware.js");


//ADD NEW REVIEWs
router.post("/",
    isLoggedin("You must be logged in to submit a review"),
    validateReview,
    wrapAsync(async(req, res)=> {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = res.locals.currentUser.id;
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success", "Review Added")
    res.redirect(`/listings/${req.params.id}`);
}));

//DELTE REVIEWS
 router.delete("/:reviewId", 
    isLoggedin("You must be login"),
    isReviewAuthor,
    wrapAsync( async(req, res)=>{
        let {id, reviewId} = req.params;
        await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
        await Review.findByIdAndDelete(reviewId);
        req.flash("success", "Review Deleted")
        res.redirect(`/listings/${id}`);

 } ) );
 module.exports = router;