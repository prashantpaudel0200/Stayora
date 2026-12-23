const Listing = require("../models/listing");
const listingCategories = require("../utils/listingCategories.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });



module.exports.index = async (req, res) => {
    const { category } = req.query;
    const location = typeof req.query.location === "string" ? req.query.location.trim() : "";

    if (category && !listingCategories.some((option) => option.value === category)) {
        return res.status(400).json({ message: "Invalid listing category." });
    }

    const filters = {};
    if (category) {
        filters.category = category;
    }
    if (location) {
        filters.location = { $regex: location, $options: "i" };
    }

    const allListings = await Listing.find(filters);
    if (req.get("Accept")?.includes("application/json")) {
        return res.json({ listings: allListings });
    }
    res.render("listings/index.ejs", {
        allListings,
        listingCategories,
        activeCategory: category || "",
        locationQuery: location,
    });
}


module.exports.renderNewListingForm = async (req, res) => {
    res.render("listings/new.ejs", { listingCategories });
}

module.exports.uploadNewListing = async (req, res) => {

    let response = await geocodingClient
            .forwardGeocode({
                query: req.body.listing.location,
                limit: 1
            })
    .send();
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user.id;
    newListing.image = {url, filename};
    newListing.geometry = response.body.features[0].geometry;
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
}


module.exports.showListing = async (req, res) => {
    let id = req.params.id;
    let listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path:"author",
            }
        })
        .populate("owner")
    if(!listing){
        req.flash("error", "Cannot find that listing!");
        res.redirect("/listings");
    } else{
        res.render("listings/show.ejs", { listing });
    }
}

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Cannot find that listing!");
        return res.redirect("/listings");
    } else {
    return res.render("listings/edit.ejs", { listing, listingCategories });
    }
}

module.exports.updateListing = async (req, res) => {
        let { id } = req.params;
        
        let listing = await Listing.findById(id);
        if(!listing.owner.equals(res.locals.currentUser.id)){
            req.flash("error", "You don't have authority to do that.");
            return res.redirect(`/listings/${id}`);
        }
        await Listing.findByIdAndUpdate( id, { ...req.body.listing });
        if(typeof req.file !== "undefined"){
            let url = req.file.path;
            let filename = req.file.filename;
            listing.image = {url, filename};
            await listing.save();
        }
        req.flash("success", "Listing Updated!");
        return res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}