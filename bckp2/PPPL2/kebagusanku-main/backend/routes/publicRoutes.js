import express from "express";
import {
  getAllDocuments,
  getDocumentById,
} from "../controllers/publicLayananController.js";

const router = express.Router();

// LIST semua layanan
router.get("/", getAllDocuments);

// DETAIL layanan by ID
router.get("/:id", getDocumentById);

export default router;
