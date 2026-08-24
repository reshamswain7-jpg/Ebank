import express from "express";

import {
  getTransactions,
  getTransactionById,
} from "../controllers/transactionController.js";

const router = express.Router();


// ===============================
// GET ALL TRANSACTIONS
// ===============================

router.get(
  "/",
  getTransactions
);


// ===============================
// GET TRANSACTION BY ID
// ===============================

router.get(
  "/:id",
  getTransactionById
);


export default router;