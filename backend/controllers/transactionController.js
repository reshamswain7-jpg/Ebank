import Transaction from "../models/Transaction.js";

// ===============================
// GET ALL TRANSACTIONS
// ===============================

export const getTransactions = async (req, res) => {
  try {
    const { accountNumber, date } = req.query;

    const filter = {};

    // Search by account number
    if (accountNumber) {
      filter.accountNumber = accountNumber;
    }

    // Search by date
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);

      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      filter.createdAt = {
        $gte: startDate,
        $lte: endDate,
      };
    }

    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalTransactions: transactions.length,
      transactions,
    });
  } catch (error) {
    console.error(
      "Get transactions error:",
      error
    );

    res.status(500).json({
      message: "Unable to fetch transactions",
    });
  }
};


// ===============================
// GET TRANSACTION BY ID
// ===============================

export const getTransactionById = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const transaction =
      await Transaction.findById(id);

    if (!transaction) {
      return res.status(404).json({
        message: "Transaction not found",
      });
    }

    res.status(200).json(transaction);
  } catch (error) {
    console.error(
      "Get transaction error:",
      error
    );

    res.status(500).json({
      message: "Unable to fetch transaction",
    });
  }
};