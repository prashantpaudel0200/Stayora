const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {isLoggedin, isOwner, validateListing} = require("../middleware.js");



//INDEX ROUTE
router.get("/", wrapAsync(async (req, res) => {
    let allListings = await Listing.find({})
        .catch((err) => {
            console.log("Fail to fetch listing data", err);
        });
    res.render("listings/index.ejs", { allListings });
}));    

//ADD NEW LISTING ROUTE
router.get("/new", 
    isLoggedin("You must be logged in to create new listing"),
    wrapAsync(async (req, res) => {
    res.render("listings/new.ejs");
}));

//UPLOAD NEW LISTING
router.post(
    "/", 
    isLoggedin("You must be logged in to create a listing"),
    validateListing,
    wrapAsync(async (req, res) => {
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user.id;
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
}));

//SHOW ROUTE
router.get("/:id",
    wrapAsync(async (req, res) => {
    let id = req.params.id;
    let listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path:"author",
            }
        })
        .populate("owner")
    // console.log(listing);
    if(!listing){
        req.flash("error", "Cannot find that listing!");
        res.redirect("/listings");
    } else{
        res.render("listings/show.ejs", { listing });
    }
}));

//EDIT ROUTE
router.get("/:id/edit",
    isLoggedin("You must be logged in to edit a listing"),
    isOwner,
    wrapAsync(async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    } else {
    return res.render("listings/edit.ejs", { listing });
    }
}));

//UPDATE ROUTE
router.put("/:id",
    isLoggedin("You must be logged in to edit a listing"),
    isOwner,
    validateListing,
    wrapAsync(async (req, res) => {
        let { id } = req.params;
        let listing = await Listing.findById(id);
        if(!listing.owner.equals(res.locals.currentUser.id)){
            req.flash("error", "You don't have authority to do that.");
            return res.redirect(`/listings/${id}`);
        }
        await Listing.findByIdAndUpdate( id, { ...req.body.listing }, { runValidators: true });
            req.flash("success", "Listing Updated!");
            return res.redirect(`/listings/${id}`);
}));

//DELETE ROUTE
router.delete("/:id", 
    isLoggedin("You must be logged in to delete a listing"),
    isOwner,
    wrapAsync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}));


 module.exports = router;