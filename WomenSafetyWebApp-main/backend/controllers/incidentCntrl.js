const asyncHandler = require("express-async-handler");
const { Incident } = require("../models/incidentRptModel");
const { User } = require("../models/userModel");

const fs = require("fs");
const path = require("path");
const AWS = require("aws-sdk");
require("dotenv").config();

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: "us-east-2",
});

const s3 = new AWS.S3();

// Add new incident report
const addIncident = asyncHandler(async (req, res) => {
  const { user, report, pincodeOfIncident, mimeType, address } = req.body;

  let mediaUrl = null;

  if (req.file) {
    // Generate clean unique key
    const fileKey = `${Date.now()}_${path.basename(req.file.originalname)}`;
    const params = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: fileKey,
      Body: fs.createReadStream(req.file.path),
      ContentType: mimeType,
    };

    const s3Response = await s3.upload(params).promise();
    mediaUrl = s3Response.Location;

    // Delete local file after upload
    fs.unlink(req.file.path, (err) => {
      if (err) console.error("Error deleting temp file:", err.message);
    });
  }

  const incident = await Incident.create({
    user,
    report,
    pincodeOfIncident,
    address,
    mediaSt: mediaUrl, // ✅ fixed typo
  });

  if (incident) {
    return res.status(201).json({
      message: "Incident reported successfully",
      incidentId: incident._id,
    });
  } else {
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Get all incidents
const getAllIncidents = asyncHandler(async (req, res) => {
  const incidents = await Incident.find({})
    .populate("user", "uname email")
    .sort({ createdAt: -1 });

  const data = incidents.map((x) => ({
    uname: x.user?.uname || "Unknown",
    address: x.address,
    pincode: x.pincodeOfIncident,
    report: x.report,
    isSeen: x.isSeen,
    image: x.mediaSt || "empty",
    createdAt: x.createdAt,
    updatedAt: x.updatedAt,
  }));

  res.status(200).json(data);
});

// Acknowledge an incident
const acknowledgeInc = asyncHandler(async (req, res) => {
  const inc = req.params.id;
  const incident = await Incident.findById(inc);

  if (!incident) {
    return res.status(404).json({ message: "Incident not found" });
  }

  incident.isSeen = true;
  await incident.save();

  res.status(200).json({ message: "Incident acknowledged successfully" });
});

module.exports = { addIncident, getAllIncidents, acknowledgeInc };
