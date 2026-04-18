const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");

const userRouter = require("./routes/userRoutes");
const authRouter = require("./routes/authRoutes");
const helpRouter = require("./routes/helprequestrouts");

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/help", helpRouter);
// MongoDB URI
const uri = "mongodb://trenzo:trenzo123@ac-3ikgyie-shard-00-00.p4hkvqb.mongodb.net:27017,ac-3ikgyie-shard-00-01.p4hkvqb.mongodb.net:27017,ac-3ikgyie-shard-00-02.p4hkvqb.mongodb.net:27017/?ssl=true&replicaSet=atlas-xhts0i-shard-0&authSource=admin&appName=Cluster0";

// Mongo Client
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await client.connect();

    const db = client.db("Trenzo");

    // ✅ FIX: attach DB to express
    app.locals.db = db;

    await db.command({ ping: 1 });
    console.log("MongoDB Connected Successfully");

    // start server ONLY after DB is ready
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (err) {
    console.log("MongoDB Error:", err);
  }
}

startServer();

// health check
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running smoothly",
  });
});