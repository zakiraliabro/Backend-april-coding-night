// controller/helprequestcontroller.js
const { ObjectId } = require("mongodb");
const helprequest = require("../modules/helprequestModel.js");

// GET ALL helprequestS
const gethelprequestcontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    if (!db) {
      return res.status(500).json({ message: "Database not initialized" });
    }

    const helprequest = await db.collection("HelpRequests").find().toArray();

    res.json(helprequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { gethelprequestcontroller };

// ADD helprequest

const addhelprequestcontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    if (!db) {
      return res.status(500).json({ message: "Database not initialized" });
    }

    const newhelprequest = req.body;

    // optional safety (you can remove if not needed)
    if (!newhelprequest || Object.keys(newhelprequest).length === 0) {
      return res.status(400).json({ message: "helprequest data is required" });
    }

    const result = await db.collection("HelpRequests").insertOne(newhelprequest);

    const savedhelprequest = await db.collection("HelpRequests").findOne({
      _id: result.insertedId,
    });

    res.status(201).json(savedhelprequest);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// UPDATE helprequest

const updatehelprequestcontroller = async (req, res) => {
  try {
    const db = req.app.locals.db;

    const helprequestId = req.params.id;

    // optional safety check
    if (!ObjectId.isValid(helprequestId)) {
      return res.status(400).json({ message: "Invalid helprequest ID" });
    }

    const result = await db.collection("HelpRequests").updateOne(
      { _id: new ObjectId(helprequestId) },
      {
        $set: req.body,
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "helprequest not found" });
    }

    const updatedhelprequest = await db.collection("HelpRequests").findOne({
      _id: new ObjectId(helprequestId),
    });

    res.json(updatedhelprequest);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE helprequest

module.exports = {
  gethelprequestcontroller,
  addhelprequestcontroller,
  updatehelprequestcontroller,
};