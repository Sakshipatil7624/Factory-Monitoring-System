const mongoose = require("mongoose");

const cameraSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "Active"
  },

  zone: {
    type: String,
    required: true
  },

  streamUrl: {
    type: String,
    required: true
  },

  latitude: Number,

  longitude: Number
});

module.exports = mongoose.model(
  "Camera",
  cameraSchema
);