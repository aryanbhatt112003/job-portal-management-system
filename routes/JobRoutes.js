const {
  jobValidation,
  validate,
} = require("../validators/jobValidator");
const admin = require("../middleware/adminMiddleware");
const protect = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const { createJob, getAllJobs, searchJobs } = require("../controllers/jobController");

router.post("/",protect,admin,jobValidation,validate, createJob);
router.get("/search",searchJobs);
router.get("/",getAllJobs);


module.exports = router;