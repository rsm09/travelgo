const Listing = require("../models/listing.js");

module.exports.index=async(req,res)=>{
    let allListings = await Listing.find({});
    res.render("./listings/index.ejs",{allListings});
}

module.exports.newListingForm=async(req,res)=>{
    res.render("./listings/new.ejs");
}

module.exports.showListings=async(req,res)=>{
    let {id} = req.params;
    let showListing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!showListing){
        req.flash("error","Listing not found!");
        res.redirect(`/listings`);
    }  
    res.render("./listings/show.ejs",{showListing});
}

module.exports.createListing=async(req,res,next)=>{
        const newListing = new Listing(req.body.listing);
        newListing.owner = req.user._id
        newListing.image.url = req.file.path
        newListing.image.filename = req.file.filename
        await newListing.save()
        req.flash("success","Listing created successfully!");
        res.redirect("/listings");       
}

module.exports.editListing=async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
     if(!listing){
        req.flash("error","Listing not found!");
        res.redirect(`/listings`);
    }  
    let originalImg = listing.image.url;
    originalImg = originalImg.replace("/upload","/upload/w_250");
    res.render("./listings/edit.ejs",{listing,originalImg});
}

module.exports.updateListing=async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if (req.file) {
        listing.image.url = req.file.path
        listing.image.filename = req.file.filename
        await listing.save()
    }
    req.flash("success","Listing updated successfully!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteListing=async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted successfully!");
    res.redirect("/listings");
}