const Listing = require("../models/listing");


module.exports.index = async (req, res) => {
    let allListings = await Listing.find({})
        .catch((err) => {
            console.log("Fail to fetch listing data", err);
        });
    res.render("listings/index.ejs", { allListings });
}


module.exports.renderNewListingForm = async (req, res) => {
    res.render("listings/new.ejs");
}


module.exports.uploadNewListing = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user.id;
    newListing.image = {url, filename};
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
    return res.render("listings/edit.ejs", { listing });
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