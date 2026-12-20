const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview, isLoggedin, isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/review.js");

//ADD NEW REVIEWs
router.post("/",
    isLoggedin("You must be logged in to submit a review"),
    validateReview,
    wrapAsync(reviewController.uploadNewReview)
);

//DELTE REVIEWS
 router.delete("/:reviewId", 
    isLoggedin("You must be login"),
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview)
);
 
 module.exports = router;