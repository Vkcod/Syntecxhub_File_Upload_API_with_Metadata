const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  createUser,
  getAllUsers,
  getUserById,
  uploadProfilePicture,
  updateProfilePicture,
  deleteProfilePicture,
} = require("../controllers/userController");

const router = express.Router();

// Multer storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    const uniqueName =
      "profile-" + Date.now() + "-" + Math.round(Math.random() * 1e9);

    cb(null, uniqueName + path.extname(file.originalname));
  },
});

// File type validation
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /jpeg|jpg|png|webp/;

  const extName = allowedFileTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mimeType = allowedFileTypes.test(file.mimetype);

  if (extName && mimeType) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed: jpeg, jpg, png, webp"));
  }
};

// Multer upload middleware
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
  },
  fileFilter: fileFilter,
});

// User Routes
router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);

// Profile Picture Routes
router.post("/:id/profile-picture", upload.single("profilePicture"), uploadProfilePicture);
router.put("/:id/profile-picture", upload.single("profilePicture"), updateProfilePicture);
router.delete("/:id/profile-picture", deleteProfilePicture);

module.exports = router;