const express = require("express");
const {
  gethelprequestcontroller,
  addhelprequestcontroller,
  updatehelprequestcontroller,

} = require("../controller/helprequestcontroller"); // File ka naam check karein

const helpRouter = express.Router();

helpRouter.get("/", gethelprequestcontroller);
helpRouter.post("/", addhelprequestcontroller);
helpRouter.put("/:id", updatehelprequestcontroller);

module.exports = helpRouter;
