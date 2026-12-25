const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  mail: { type: String, required: true },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "in_review", "resolved", "rejected"],
    default: "pending"
  },
  adminResponse: String
}, { timestamps: true });

module.exports = mongoose.model("Complaint", complaintSchema);
