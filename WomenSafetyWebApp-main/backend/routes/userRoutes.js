const express = require('express');
const router = express.Router();

const { Incident } = require('../models/incidentRptModel');
const { Emergency } = require('../models/emergencyModel');
const { User } = require('../models/userModel');

const {
  userInfo,
  registerUser,
  loginUser,
  verifyemail,
  profileUpdate
} = require('../controllers/userCntrl');

const validateToken = require('../middlewares/validateToken');

// ------------------------
// Test / root GET route
// ------------------------
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users); // return all users
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------------
// User authentication routes
// ------------------------
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/emailverify/:tokenId', verifyemail);

// ------------------------
// Protected routes (require token)
// ------------------------
router.get('/get_user_info', validateToken, userInfo);
router.put('/update', validateToken, profileUpdate);

// ------------------------
// Get selected incidents and emergencies
// ------------------------
router.get('/getselected', async (req, res) => {
  try {
    const incidentsData = [];
    const emergencyData = [];

    const incidents = await Incident.find({ isSeen: true });
    for (const incident of incidents) {
      const user = await User.findById(incident.user);
      if (user) {
        incidentsData.push({
          uname: user.uname,
          address: incident.address,
          pincode: incident.pincodeOfIncident,
          report: incident.report,
          isSeen: incident.isSeen,
          image: incident.meidaSt || "empty",
          createdAt: incident.createdAt,
          updatedAt: incident.updatedAt
        });
      }
    }

    const emergencies = await Emergency.find({ isResolved: true });
    for (const emer of emergencies) {
      const user = await User.findById(emer.user);
      if (user) {
        emergencyData.push({
          _id: emer._id,
          mapLct: emer.emergencyLctOnMap,
          addressOfInc: emer.addressOfIncd,
          username: user.uname,
          userId: user._id,
          emergencyNo: user.emergencyNo,
          isResolved: emer.isResolved,
          createdAt: emer.createdAt,
          updatedAt: emer.updatedAt
        });
      }
    }

    res.status(200).json({ incidents: incidentsData, emergency: emergencyData });
  } catch (error) {
    console.error("Error fetching selected data:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
