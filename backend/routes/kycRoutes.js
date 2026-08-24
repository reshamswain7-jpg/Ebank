
import express from "express";

import {
  submitKyc,
  getKycByUser,
  getAllKyc,
  verifyKyc,
  rejectKyc,
} from "../controllers/kycController.js";

const router = express.Router();


// ======================================
// SUBMIT KYC
// POST /api/kyc
// ======================================

router.post("/", submitKyc);


// ======================================
// GET ALL KYC
// GET /api/kyc
// ======================================

router.get("/", getAllKyc);


// ======================================
// GET KYC BY USER
// GET /api/kyc/user/:userId
// ======================================

router.get(
  "/user/:userId",
  getKycByUser
);


// ======================================
// VERIFY KYC
// PUT /api/kyc/:id/verify
// ======================================

router.put(
  "/:id/verify",
  verifyKyc
);


// ======================================
// REJECT KYC
// PUT /api/kyc/:id/reject
// ======================================

router.put(
  "/:id/reject",
  rejectKyc
);


export default router;

