const express = require("express");
const router = express.Router({mergeParams: true});
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");
const { addReview, delReview } = require("../controllers/reviewController.js");

//add review
router.post("/",isLoggedIn,validateReview,addReview);

//delete review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,delReview)

module.exports = router;