
import express from "express";

import {
  getAccounts,
  searchAccount,
  creditMoney,
  debitMoney,
} from "../controllers/accountController.js";

const router = express.Router();


// ===============================
// GET ALL ACCOUNTS
// ===============================

router.get("/", getAccounts);


// ===============================
// SEARCH ACCOUNT
// ===============================

router.get(
  "/search/:accountNumber",
  searchAccount
);


// ===============================
// CREDIT MONEY
// ===============================

router.post(
  "/credit",
  creditMoney
);


// ===============================
// DEBIT MONEY
// ===============================

router.post(
  "/debit",
  debitMoney
);


export default router;

