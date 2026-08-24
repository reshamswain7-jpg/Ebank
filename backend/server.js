
import dotenv from "dotenv";

// ======================================
// LOAD ENVIRONMENT VARIABLES FIRST
// ======================================

dotenv.config();


import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import accountRoutes from "./routes/accountRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import kycRoutes from "./routes/kycRoutes.js";


// ======================================
// EXPRESS APP
// ======================================

const app = express();


// ======================================
// MIDDLEWARE
// ======================================

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());


// ======================================
// HOME / SERVER TEST
// ======================================

app.get("/", (req, res) => {
  res.status(200).json({
    message:
      "EBank Backend is running successfully",
  });
});


// ======================================
// AUTH ROUTES
// ======================================

app.use(
  "/api/auth",
  authRoutes
);


// ======================================
// ACCOUNT ROUTES
// ======================================

app.use(
  "/api/accounts",
  accountRoutes
);


// ======================================
// TRANSACTION ROUTES
// ======================================

app.use(
  "/api/transactions",
  transactionRoutes
);


// ======================================
// KYC ROUTES
// ======================================

app.use(
  "/api/kyc",
  kycRoutes
);


// ======================================
// SERVER PORT
// ======================================

const PORT =
  process.env.PORT || 5000;


// ======================================
// START SERVER
// ======================================

const startServer = async () => {

  try {

    // Connect MongoDB
    await connectDB();


    // Start Express server
    app.listen(
      PORT,
      () => {

        console.log(
          `EBank Server running on http://localhost:${PORT}`
        );

      }
    );

  } catch (error) {

    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);

  }
};


// ======================================
// START APPLICATION
// ======================================

startServer();

