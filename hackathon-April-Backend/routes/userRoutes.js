const express = require("express");
const {
  getusercontroller,
  addusercontroller,
  updateUsercontroller,
  deleteusercontroller,
} = require("../controller/usercontroller"); // File ka naam check karein

const userRouter = express.Router();

userRouter.get("/", getusercontroller);
userRouter.post("/", addusercontroller);
userRouter.put("/:id", updateUsercontroller);
userRouter.delete("/:id", deleteusercontroller);

module.exports = userRouter;
