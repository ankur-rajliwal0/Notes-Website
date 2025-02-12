const Note = require("../model/NoteModel.js");

async function AddNote(req, res) {
  try {
    const { Category, Description } = req.body;

    // Validate required fields
    if (!Category || !Description) {
      return res
        .status(400)
        .json({ message: "Category and Description are required." });
    }

    const SaveNote = await Note.create({ Category, Description });

    return res.status(201).json({ message: "Note added successfully",SaveNote });
  } catch (err) {
    console.error("Error adding note:", err.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = AddNote;
