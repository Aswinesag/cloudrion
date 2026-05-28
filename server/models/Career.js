const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    position: String,
    resume: String, // file URL
  },
  { timestamps: true }
);

module.exports = mongoose.model("Career", careerSchema);