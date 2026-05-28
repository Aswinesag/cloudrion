const Career = require("../models/Career");

exports.applyJob = async (req, res, next) => {
  try {
    const application = await Career.create(req.body);
    res.status(201).json({
      message: "Application submitted",
      application,
    });
  } catch (error) {
    next(error);
  }
};

exports.getApplications = async (req, res, next) => {
  try {
    const apps = await Career.find().sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    next(error);
  }
};