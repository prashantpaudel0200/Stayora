const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedin, isOwner, validateListing } = require("../middleware.js");

const listingController = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage });

router
    .route("/")
    .get(wrapAsync(listingController.index))
    // .post(
    //     isLoggedin("You must be logged in to create a listing"),
    //     validateListing,
    //     wrapAsync(listingController.uploadNewListing)
    // );
    .post(upload.single("listing[image]"),(req, res)=>{
        res.send(req.file);
    });

//ADD NEW LISTING ROUTE
router.get("/new",
    isLoggedin("You must be logged in to create new listing"),
    wrapAsync(listingController.renderNewListingForm)
);

router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedin("You must be logged in to edit a listing"),
        isOwner,
        validateListing,
        wrapAsync(listingController.updateListing))
    .delete(
        isLoggedin("You must be logged in to delete a listing"),
        isOwner,
        wrapAsync(listingController.destroyListing)
    );


//EDIT ROUTE
router.get("/:id/edit",
    isLoggedin("You must be logged in to edit a listing"),
    isOwner,
    wrapAsync(listingController.renderEditForm)
);

module.exports = router;