require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const notesRouter = require("./routes/notes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/notes", notesRouter);

// Any /api route that didn't match above
app.use("/api", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Catches errors thrown by middleware, such as invalid JSON bodies
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

if (require.main === module) {
  app.listen(process.env.PORT || 5000, () =>
    console.log(`Server running on port ${process.env.PORT || 5000}`),
  );
}

module.exports = app;
