
import Kyc from "../models/Kyc.js";

// ======================================
// SUBMIT KYC
// ======================================

export const submitKyc = async (req, res) => {
  try {
    const {
      userId,
      fullName,
      dateOfBirth,
      pan,
      aadhaar,
      mobile,
      email,
      address,
      city,
      state,
      pincode,
    } = req.body;

    // Required fields
    if (
      !userId ||
      !fullName ||
      !dateOfBirth ||
      !pan ||
      !aadhaar ||
      !mobile ||
      !email ||
      !address ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        message: "All KYC fields are required",
      });
    }

    // Check existing KYC for user
    const existingKyc = await Kyc.findOne({
      userId,
    });

    if (existingKyc) {
      return res.status(400).json({
        message: "KYC already submitted",
        kyc: existingKyc,
      });
    }

    // Check PAN
    const existingPan = await Kyc.findOne({
      pan: pan.toUpperCase(),
    });

    if (existingPan) {
      return res.status(400).json({
        message: "PAN is already registered",
      });
    }

    // Check Aadhaar
    const existingAadhaar = await Kyc.findOne({
      aadhaar,
    });

    if (existingAadhaar) {
      return res.status(400).json({
        message: "Aadhaar is already registered",
      });
    }

    // Create KYC
    const kyc = await Kyc.create({
      userId,
      fullName,
      dateOfBirth,
      pan: pan.toUpperCase(),
      aadhaar,
      mobile,
      email,
      address,
      city,
      state,
      pincode,
      status: "Pending",
    });

    res.status(201).json({
      message: "KYC submitted successfully",
      kyc,
    });

  } catch (error) {
    console.error("Submit KYC error:", error);

    res.status(500).json({
      message: "Unable to submit KYC",
    });
  }
};


// ======================================
// GET KYC BY USER
// ======================================

export const getKycByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const kyc = await Kyc.findOne({
      userId,
    }).populate(
      "userId",
      "fullName email mobile"
    );

    if (!kyc) {
      return res.status(404).json({
        message: "KYC not found",
      });
    }

    res.status(200).json(kyc);

  } catch (error) {
    console.error("Get KYC error:", error);

    res.status(500).json({
      message: "Unable to fetch KYC",
    });
  }
};


// ======================================
// GET ALL KYC
// ======================================

export const getAllKyc = async (req, res) => {
  try {
    const kycs = await Kyc.find()
      .populate(
        "userId",
        "fullName email mobile"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalKyc: kycs.length,
      kycs,
    });

  } catch (error) {
    console.error("Get all KYC error:", error);

    res.status(500).json({
      message: "Unable to fetch KYC records",
    });
  }
};


// ======================================
// VERIFY KYC
// ======================================

export const verifyKyc = async (req, res) => {
  try {
    const { id } = req.params;

    const kyc = await Kyc.findById(id);

    if (!kyc) {
      return res.status(404).json({
        message: "KYC not found",
      });
    }

    kyc.status = "Verified";
    kyc.rejectionReason = "";

    await kyc.save();

    res.status(200).json({
      message: "KYC verified successfully",
      kyc,
    });

  } catch (error) {
    console.error("Verify KYC error:", error);

    res.status(500).json({
      message: "Unable to verify KYC",
    });
  }
};


// ======================================
// REJECT KYC
// ======================================

export const rejectKyc = async (req, res) => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    const kyc = await Kyc.findById(id);

    if (!kyc) {
      return res.status(404).json({
        message: "KYC not found",
      });
    }

    kyc.status = "Rejected";
    kyc.rejectionReason =
      rejectionReason || "KYC rejected";

    await kyc.save();

    res.status(200).json({
      message: "KYC rejected successfully",
      kyc,
    });

  } catch (error) {
    console.error("Reject KYC error:", error);

    res.status(500).json({
      message: "Unable to reject KYC",
    });
  }
};

