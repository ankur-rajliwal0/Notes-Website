const Note = require("../model/NoteModel.js");

const mongoose = require("mongoose");

async function DeleteNote(req, res) {
  try {
    const id = req.params.id;
    console.log(id); // Retrieve the id from the URL
    const removeNotes = await Note.findByIdAndDelete(id);

    // If no note is found with the given id
    if (!removeNotes) {
      return res.status(404).json({ message: "Note not found" });
    }

    // Successfully deleted
    return res.status(200).json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error("Error deleting note:", err);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = DeleteNote;
