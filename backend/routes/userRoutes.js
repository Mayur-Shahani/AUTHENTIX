const express = require("express");
const router = express.Router();

const { getProfile, getAllUsers, updateUser, deleteUser } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get("/profile", protect, getProfile);
router.get("/", protect, authorizeRoles("Admin"), getAllUsers);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, authorizeRoles("Admin"), deleteUser);

module.exports = router;
