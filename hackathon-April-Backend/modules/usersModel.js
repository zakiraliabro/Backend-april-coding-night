const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true },
  password: { type: String, required: true },
  interest: { type: String, required: true },
  skills: { type: String, required: true },
  location: { type: String, required: true }
});

const Users = mongoose.model("User", userSchema);

module.exports = Users;
