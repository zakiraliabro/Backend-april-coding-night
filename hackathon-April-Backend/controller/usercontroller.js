// controller/usercontroller.js

const User = require("../modules/usersModel.js");

// GET ALL USERS
const getusercontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    if (!db) {
      return res.status(500).json({ message: "Database not initialized" });
    }

    const users = await db.collection("users").find().toArray();

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getusercontroller };

// ADD USER

const addusercontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    if (!db) {
      return res.status(500).json({ message: "Database not initialized" });
    }

    const newUser = req.body;

    // optional safety (you can remove if not needed)
    if (!newUser || Object.keys(newUser).length === 0) {
      return res.status(400).json({ message: "User data is required" });
    }

    const result = await db.collection("users").insertOne(newUser);

    const savedUser = await db.collection("users").findOne({
      _id: result.insertedId,
    });

    res.status(201).json(savedUser);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// UPDATE USER

const updateUsercontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const userId = req.params.id;

    // optional safety check
    if (!ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const result = await db.collection("users").updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: req.body,
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await db.collection("users").findOne({
      _id: new ObjectId(userId),
    });

    res.json(updatedUser);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE USER
const { ObjectId } = require("mongodb");

const deleteusercontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const userId = req.params.id;

    const result = await db.collection("users").deleteOne({
      _id: new ObjectId(userId),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getusercontroller,
  addusercontroller,
  updateUsercontroller,
  deleteusercontroller,
};