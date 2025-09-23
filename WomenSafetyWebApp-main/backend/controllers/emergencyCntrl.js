const asyncHandler = require("express-async-handler");
const { User } = require('../models/userModel');
const { Emergency } = require('../models/emergencyModel');
const { sendHelpEmail, sendHelpEmailContacts } = require('../utils/email');
const axios = require('axios');

const getData = async (url) => {
  try {
    const { data } = await axios.get(url);
    return data;
  } catch (e) {
    console.log(e.message);
  }
};

// Send emergency and notify contacts
const sendEmergencyCtrl = asyncHandler(async (req, res) => {
  const { userId, lat, long } = req.body;
  if (!lat || !long) {
    res.status(403).json({ message: "latitude or longitude is missing" });
    return;
  }

  const resp = await getData(`https://apis.mapmyindia.com/advancedmaps/v1/YOUR_API_KEY/rev_geocode?lat=${lat}&lng=${long}`);
  const pincode = resp.results[0].pincode;
  const formattedAddress = resp.results[0].formatted_address;

  const user = await User.findById(userId);
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  const recipients = [user.emergencyMail];
  if (user.extraEmail1) recipients.push(user.extraEmail1);
  if (user.extraEmail2) recipients.push(user.extraEmail2);

  await sendHelpEmail(recipients, lat, long, user.uname, pincode, formattedAddress);

  const nearby = [];
  const users = await User.find({ pinCode: pincode });
  for (const x of users) nearby.push(x.email);

  await sendHelpEmailContacts(nearby, lat, long, user.uname, pincode, formattedAddress);

  const emergency = await Emergency.create({
    user: userId,
    emergencyLctOnMap: `https://maps.google.com/maps?q=${lat},${long}&hl=en&z=14`,
    addressOfIncd: formattedAddress
  });

  res.status(200).json({ message: "Sent an SOS for help" });
});

// Get all emergencies
const getAllEmergencies = asyncHandler(async (req, res) => {
  const data = [];
  const emergencies = await Emergency.find({});
  for (const x of emergencies) {
    const user = await User.findById(x.user);
    if (user) {
      data.push({
        _id: x._id,
        mapLct: x.emergencyLctOnMap,
        addressOfInc: x.addressOfIncd,
        username: user.uname,
        userId: user._id,
        emergencyNo: user.emergencyNo,
        isResolved: x.isResolved,
        createdAt: x.createdAt,
        updatedAt: x.updatedAt
      });
    }
  }
  res.status(200).json(data);
});

// Get single emergency and mark as resolved
const getSingleEmergency = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const emergency = await Emergency.findById(id);
  if (emergency) {
    emergency.isResolved = true;
    await emergency.save();

    const user = await User.findById(emergency.user);
    if (user) {
      res.status(200).json({
        _id: emergency._id,
        mapLct: emergency.emergencyLctOnMap,
        addressOfInc: emergency.addressOfIncd,
        username: user.uname,
        emergencyNo: user.emergencyNo,
        isResolved: emergency.isResolved
      });
    }
  } else {
    res.status(404).json({ message: "Emergency not found" });
  }
});

// Update emergency to resolved
const emergencyUpdate = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const emergency = await Emergency.findById(id);
  if (emergency) {
    emergency.isResolved = true;
    await emergency.save();
    res.status(200).json({ message: "Resolved" });
  } else {
    res.status(404).json({ message: "Emergency not found" });
  }
});

module.exports = { sendEmergencyCtrl, getAllEmergencies, getSingleEmergency, emergencyUpdate };
