require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { connectDB } = require("./config/db");
const apiRouter = require("./routes/api");

const PORT = process.env.PORT || 3001;
const mongoUri = process.env.MONGO_URL;

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// API Routes
app.use("/", apiRouter);

// Start server
app.listen(PORT, async () => {
  console.log("App Started");
  await connectDB(mongoUri);
  console.log(`Server is running on port ${PORT}`);
});
