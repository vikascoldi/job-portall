const mongoose = require("mongoose");

const savedJobSchema = new mongoose.Schema(
  {
    jobseeker: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  },
  { timestamps: true }
);

savedJobSchema.index({ job: 1, jobseeker: 1 }, { unique: true });

module.exports = mongoose.models.savedJobs || mongoose.model("savedJobs", savedJobSchema);