const mongoose = require("mongoose");

const fileActionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  fileId: { type: mongoose.Schema.Types.ObjectId, ref: "File" },
  type: { type: String, enum: ["depot", "telechargement"], required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("FileAction", fileActionSchema);
