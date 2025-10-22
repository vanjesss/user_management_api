import express from "express";
import upload from "../middleware/upload.js";
import { verifyToken } from "../middleware/auth.js";

import { uploadAvatar } from "../controllers/userController.js";

const router = express.Router();

router.post("/upload", verifyToken, upload.single("file"), uploadAvatar);

export default router;