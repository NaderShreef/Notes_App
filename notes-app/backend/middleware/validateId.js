const mongoose = require("mongoose");

const validateId = (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(404).json({ message: "Note not found" });
  }
  next();
};

module.exports = validateId;
