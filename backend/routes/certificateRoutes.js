
const express = require("express");
const router = express.Router();

const {
    generateCertificate,
    verifyCertificate,
} = require("../controllers/certificateController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Generate certificate - Students only
router.post(
    "/:courseId/generate",
    protect,
    authorizeRoles("student"),
    generateCertificate
);

// Verify certificate - Public access (no login required)
router.get(
    "/verify/:certificateId",
    verifyCertificate
);

module.exports = router;

