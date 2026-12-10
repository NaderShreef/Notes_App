const Note = require("../models/note.js");
const mongoose = require("mongoose");
const { validateTitle } = require("../utils/validateNote");
const MAX_TITLE_LENGTH = 40;
// Get all notes
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get a note
const getNote = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: "Note not found" });
  }
  try {
    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Create a note
const createNote = async (req, res) => {
  const { cleanTitle, message } = validateTitle(req.body.title);
  if (message) {
    return res.status(400).json({ message, emptyFields: ["title"] });
  }

  try {
    const note = await Note.create({
      title: cleanTitle,
      content: req.body.content,
    });
    res.status(201).json(note);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// Delete a note
const deleteNote = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: "Note not found" });
  }
  try {
    const note = await Note.findByIdAndDelete(id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update a note
const updateNote = async (req, res) => {
  const { cleanTitle, message } = validateTitle(req.body.title);
  if (message) {
    return res.status(400).json({ message, emptyFields: ["title"] });
  }

  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title: cleanTitle, content: req.body.content ?? "" },
      { returnDocument: "after", runValidators: true },
    );
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.status(200).json(note);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createNote, getNotes, getNote, deleteNote, updateNote };
