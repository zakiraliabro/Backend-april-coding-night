const mongoose = require("mongoose");

const HelpRequestSchema = new mongoose.Schema({
  userid: { type: String, required: true },
  title: { type: String, required: true,  },
  description: { type: String, required: true },
  helperuid: { type: String, required: true },
  catagery: { type: String, required: true },
  tag: { type: String, required: true },
  urgency: { type: String, required: true },
  status: { type: String, required: true },

});

const HelpRequest = mongoose.model("HelpRequest", HelpRequestSchema);

module.exports = HelpRequest;
