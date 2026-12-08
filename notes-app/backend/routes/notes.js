const express = require("express");
const mongoose = require("mongoose");
const {
  createNote,
  getNote,
  getNotes,
  deleteNote,
  updateNote,
} = require("../controllers/noteController");
const validateId = require("../middleware/validateId");

const router = express.Router();

router.param("id", validateId);
// get all notes
router.get("/", getNotes);
//get one note
router.get("/:id", getNote);
// post notes
router.post("/", createNote);
// delete note
router.delete("/:id", deleteNote);
// update note
router.put("/:id", updateNote);
module.exports = router;
