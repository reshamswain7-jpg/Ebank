import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    accountNumber: {
      type: String,
      required: true,
      index: true,
    },

    transactionType: {
      type: String,
      enum: ["Credit", "Debit"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    balanceAfterTransaction: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Transaction = mongoose.model(
  "Transaction",
  transactionSchema
);

export default Transaction;