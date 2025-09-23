const Router = require("express");
const router = Router();
const { sendEmergencyCtrl, getAllEmergencies, getSingleEmergency, emergencyUpdate } = require("../controllers/emergencyCntrl");

// Routes
router.route("/emergencyPressed").post(sendEmergencyCtrl);
router.route("/").get(getAllEmergencies);
router.route("/:id").get(getSingleEmergency).patch(emergencyUpdate);

module.exports = router;
