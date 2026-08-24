import bcrypt from "bcryptjs";

import User from "../models/User.js";
import Account from "../models/Account.js";


export const registerUser = async (req, res) => {

  try {

    const {
      fullName,
      email,
      mobile,
      gender,
      fatherName,
      aadhaar,
      pan,
      address,
      password,
    } = req.body;


    // Check required fields

    if (
      !fullName ||
      !email ||
      !mobile ||
      !gender ||
      !fatherName ||
      !aadhaar ||
      !pan ||
      !address ||
      !password
    ) {

      return res.status(400).json({
        message: "Please fill all required fields",
      });

    }


    // Check email

    const existingEmail = await User.findOne({
      email,
    });

    if (existingEmail) {

      return res.status(400).json({
        message: "Email already registered",
      });

    }


    // Check mobile

    const existingMobile = await User.findOne({
      mobile,
    });

    if (existingMobile) {

      return res.status(400).json({
        message: "Mobile number already registered",
      });

    }


    // Hash password

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );


    // Create user

    const user = await User.create({

      fullName,
      email,
      mobile,
      gender,
      fatherName,
      aadhaar,
      pan,
      address,
      password: hashedPassword,

    });


    // Generate account number

    const accountNumber =
      "1000000000" +
      (await Account.countDocuments() + 1);


    // Create bank account

    const account = await Account.create({

      userId: user._id,

      accountNumber,

      balance: 0,

      status: "Active",

    });


    // Send response

    res.status(201).json({

      message: "Account created successfully",

      user: {

        id: user._id,

        fullName: user.fullName,

        email: user.email,

        mobile: user.mobile,

      },

      account: {

        accountNumber: account.accountNumber,

        balance: account.balance,

        status: account.status,

      },

    });


  } catch (error) {

    console.error(
      "Register error:",
      error
    );

    res.status(500).json({

      message:
        "Server error while creating account",

    });

  }

};