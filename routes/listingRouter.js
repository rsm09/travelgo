const express = require("express");
const router = express.Router({mergeParams: true}); 
const { isLoggedIn,isOwner,validateListing } = require("../middleware.js");
const { index, newListingForm, showListings, createListing, editListing, updateListing, deleteListing } = require("../controllers/listingController.js");
const multer = require("multer")
const {storage} = require("../cloudinaryConfig.js")
const upload = multer({storage})

//index
router.get("/",index);

//new 
router.get("/new",isLoggedIn,newListingForm);

//show route
router.get("/:id",showListings);

//create
router.post("/",isLoggedIn,upload.single('listing[image]'),validateListing,createListing);

//edit
router.get("/:id/edit",isLoggedIn,isOwner,editListing);

//update
router.put("/:id",isLoggedIn,isOwner,upload.single('listing[image]'),validateListing,updateListing);

//delete
router.delete("/:id",isLoggedIn,isOwner,deleteListing);

module.exports = router;