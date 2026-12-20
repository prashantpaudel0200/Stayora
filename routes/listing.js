const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedin, isOwner, validateListing} = require("../middleware.js");

const listingController = require("../controllers/listings.js");

//INDEX ROUTE
router.get("/", wrapAsync(listingController.index));    

//ADD NEW LISTING ROUTE
router.get("/new", 
    isLoggedin("You must be logged in to create new listing"),
    wrapAsync(listingController.renderNewListingForm)
);

//UPLOAD NEW LISTING
router.post(
    "/", 
    isLoggedin("You must be logged in to create a listing"),
    validateListing,
    wrapAsync(listingController.uploadNewListing)
);

//SHOW ROUTE
router.get("/:id",
    wrapAsync(listingController.showListing)
);

//EDIT ROUTE
router.get("/:id/edit",
    isLoggedin("You must be logged in to edit a listing"),
    isOwner,
    wrapAsync(listingController.renderEditForm)
);

//UPDATE ROUTE
router.put("/:id",
    isLoggedin("You must be logged in to edit a listing"),
    isOwner,
    validateListing,
    wrapAsync(listingController.updateListing));

//DELETE ROUTE
router.delete("/:id", 
    isLoggedin("You must be logged in to delete a listing"),
    isOwner,
    wrapAsync(listingController.destroyListing)
);

module.exports = router;