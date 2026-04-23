const SavedJob = require("../model/savedJJobs");

// @desc Save a job
exports.saveJob = async (req, res) => {
  try {
    const exists= await SavedJob.findOne({job: req.params.jobId,jobseeker:req.user._id});
    if(exists) return  res.status(400).json({message:"Job already  Saved"})
      const saved= await SavedJob.create({job:req.params.jobId, jobseeker:req.user._id});
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to save jobs", error: err.message });
  }
};

// @desc Unsave a job
exports.unsaveJob = async (req, res) => {
  try {
    await SavedJob.findOneAndDelete({job:req.params.jobId, jobseeker:req.user._id});
    res.json({message:"Job Remove from saved list"})
  } catch (err) {
    res.status(500).json({ message: "Failed to remove saved jobs", error: err.message });
  }
};

// @desc Get saved jobs for current user
exports.getMySavedJobs = async (req, res) => {
  try {
    const savedJoBs= await  SavedJob.find({jobseeker:req.user._id})
    .populate({
      path:"job",
      populate:{
        path:"company",
        select:"name companyName companyLogo",
      },

    });
    res.json(savedJoBs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch saved jobs", error: err.message });
  }
};
