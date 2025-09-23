const asyncHandler = require('express-async-handler');
const { User } = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { generateverificationToken, sendVerificationEmail } = require('../utils/email');
const { successFullVerification } = require('../utils/emailTemplate');

const userInfo = asyncHandler(async (req, res) => {
  res.json(req.user);
});

// Register User
const registerUser = asyncHandler(async (req, res) => {
  const { uname, email, password, phone, emergencyNo, emergencyMail, pincode } = req.body;

  if (!uname || !email || !password) {
    return res.status(400).json({ success: false, message: "All fields are mandatory" });
  }

  const userAvailable = await User.findOne({ email });
  if (userAvailable) {
    return res.status(400).json({ success: false, message: "Email already exists" });
  }

  const verificationToken = generateverificationToken(email);
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    uname,
    email,
    password: hashedPassword,
    verificationToken,
    phoneNo: phone,
    emergencyMail,
    emergencyNo,
    pinCode: pincode
  });

  await sendVerificationEmail(email, verificationToken);

  res.status(201).json({ success: true, message: "User registered successfully. Please verify your email." });
});

// Verify Email
const verifyemail = async (req, res) => {
  try {
    const tokenId = req.params.tokenId;
    const user = await User.findOne({ verificationToken: tokenId });

    if (!user) {
      return res.status(404).json({ success: false, error: 'Invalid verification token.' });
    }

    user.isVerified = true;
    user.verificationToken = null;
    await user.save();

    const congratulationContent = successFullVerification();
    res.status(200).send(congratulationContent);

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error during email verification.' });
  }
};

// Login User
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "All fields are mandatory" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ success: false, message: `User with ${email} does not exist` });
  }

  if (!user.isVerified) {
    return res.status(403).json({ success: false, message: "Your email is not verified" });
  }

  if (user && await bcrypt.compare(password, user.password)) {
    const accessToken = jwt.sign({
      user: {
        username: user.uname,
        email: user.email,
        id: user._id
      }
    }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "1y" });

    res.status(200).json({ success: true, user, token: accessToken });
  } else {
    res.status(400).json({ success: false, message: "Password is not valid" });
  }
});

// Profile Update
const profileUpdate = asyncHandler(async (req, res) => {
  const { uid, uname, email, phoneNo, address, pincode, emergencyMail, emergencyNo, extraEmail1, extraEmail2, extraPhone1, extraPhone2 } = req.body;
  const user = await User.findById(uid);

  if (user) {
    user.uname = uname;
    user.email = email;
    user.phoneNo = phoneNo;
    user.address = address;
    user.pinCode = pincode;
    user.emergencyMail = emergencyMail;
    user.emergencyNo = emergencyNo;
    user.extraEmail1 = extraEmail1;
    user.extraEmail2 = extraEmail2;
    user.extraPhone1 = extraPhone1;
    user.extraPhone2 = extraPhone2;

    await user.save();
    res.status(200).json({ success: true, message: "User updated successfully" });
  } else {
    res.status(404).json({ success: false, message: "User not found" });
  }
});

module.exports = {
  userInfo,
  registerUser,
  loginUser,
  verifyemail,
  profileUpdate
};
