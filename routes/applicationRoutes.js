const express = require("express");
const router = express.Router();

const { applyJob, getMyApplications, deleteApplication} = require("../controllers/applicationController");
const protect = require("../middleware/authMiddleware");

router.get("/my",protect,getMyApplications);
router.post("/:jobId/apply", protect, applyJob);
router.delete("/:id",protect, deleteApplication);

module.exports = router;