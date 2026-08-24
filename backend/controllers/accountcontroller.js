
import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";


// =====================================================
// GET ALL ACCOUNTS
// =====================================================

export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find()
      .populate(
        "userId",
        "fullName email mobile"
      )
      .sort({ createdAt: -1 });


    // Total accounts
    const totalAccounts = accounts.length;


    // Active accounts
    const activeAccounts = accounts.filter(
      (account) =>
        account.status === "Active"
    ).length;


    // Total balance
    const totalBalance = accounts.reduce(
      (total, account) =>
        total +
        Number(account.balance || 0),
      0
    );


    res.status(200).json({
      totalAccounts,
      activeAccounts,
      totalBalance,
      accounts,
    });

  } catch (error) {

    console.error(
      "Get accounts error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to fetch accounts",
    });
  }
};



// =====================================================
// SEARCH ACCOUNT
// =====================================================

export const searchAccount = async (
  req,
  res
) => {

  try {

    const {
      accountNumber
    } = req.params;


    const account =
      await Account.findOne({
        accountNumber,
      }).populate(
        "userId",
        "fullName email mobile"
      );


    if (!account) {

      return res.status(404).json({
        message:
          "Account not found",
      });

    }


    res.status(200).json(
      account
    );

  } catch (error) {

    console.error(
      "Search account error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to search account",
    });
  }
};



// =====================================================
// CREDIT / DEPOSIT MONEY
// =====================================================

export const creditMoney = async (
  req,
  res
) => {

  try {

    const {
      accountNumber,
      amount,
    } = req.body;


    // Validate input
    if (
      !accountNumber ||
      amount === undefined ||
      amount === null ||
      amount === ""
    ) {

      return res.status(400).json({
        message:
          "Account number and amount are required",
      });

    }


    const depositAmount =
      Number(amount);


    // Validate amount
    if (
      !Number.isFinite(
        depositAmount
      ) ||
      depositAmount <= 0
    ) {

      return res.status(400).json({
        message:
          "Amount must be greater than 0",
      });

    }


    // Find account
    const account =
      await Account.findOne({
        accountNumber,
      });


    if (!account) {

      return res.status(404).json({
        message:
          "Account not found",
      });

    }


    // Check account status
    if (
      account.status !== "Active"
    ) {

      return res.status(400).json({
        message:
          "Account is not active",
      });

    }


    // Current balance
    const currentBalance =
      Number(
        account.balance || 0
      );


    // Add money
    const newBalance =
      currentBalance +
      depositAmount;


    account.balance =
      newBalance;


    // Save account
    await account.save();


    // Save transaction
    const transaction =
      await Transaction.create({

        accountNumber:
          account.accountNumber,

        transactionType:
          "Credit",

        amount:
          depositAmount,

        balanceAfterTransaction:
          newBalance,

        description:
          "Money deposited",

      });


    res.status(200).json({

      message:
        "Money deposited successfully",

      account: {

        accountNumber:
          account.accountNumber,

        balance:
          account.balance,

        status:
          account.status,

      },

      transaction,

    });

  } catch (error) {

    console.error(
      "Credit error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to deposit money",
    });
  }
};



// =====================================================
// DEBIT / WITHDRAW MONEY
// =====================================================

export const debitMoney = async (
  req,
  res
) => {

  try {

    const {
      accountNumber,
      amount,
    } = req.body;


    // Validate input
    if (
      !accountNumber ||
      amount === undefined ||
      amount === null ||
      amount === ""
    ) {

      return res.status(400).json({
        message:
          "Account number and amount are required",
      });

    }


    const withdrawAmount =
      Number(amount);


    // Validate amount
    if (
      !Number.isFinite(
        withdrawAmount
      ) ||
      withdrawAmount <= 0
    ) {

      return res.status(400).json({
        message:
          "Amount must be greater than 0",
      });

    }


    // Find account
    const account =
      await Account.findOne({
        accountNumber,
      });


    if (!account) {

      return res.status(404).json({
        message:
          "Account not found",
      });

    }


    // Check account status
    if (
      account.status !== "Active"
    ) {

      return res.status(400).json({
        message:
          "Account is not active",
      });

    }


    // Current balance
    const currentBalance =
      Number(
        account.balance || 0
      );


    // Check sufficient balance
    if (
      currentBalance <
      withdrawAmount
    ) {

      return res.status(400).json({
        message:
          "Insufficient balance",
      });

    }


    // Subtract money
    const newBalance =
      currentBalance -
      withdrawAmount;


    account.balance =
      newBalance;


    // Save account
    await account.save();


    // Save transaction
    const transaction =
      await Transaction.create({

        accountNumber:
          account.accountNumber,

        transactionType:
          "Debit",

        amount:
          withdrawAmount,

        balanceAfterTransaction:
          newBalance,

        description:
          "Money withdrawn",

      });


    res.status(200).json({

      message:
        "Money withdrawn successfully",

      account: {

        accountNumber:
          account.accountNumber,

        balance:
          account.balance,

        status:
          account.status,

      },

      transaction,

    });

  } catch (error) {

    console.error(
      "Debit error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to withdraw money",
    });
  }
};

