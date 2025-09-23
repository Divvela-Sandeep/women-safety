const mongoose = require("mongoose");

const IncidentSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true
    },
    mediaSt: { // fixed typo
      type: String,
    },
    pincodeOfIncident: {
      type: String,
    },
    report: {
      type: String,
      required: true
    },
    isSeen: {
      type: Boolean,
      default: false
    },
    address: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

const Incident = mongoose.model("Incident", IncidentSchema);
module.exports = { Incident };
