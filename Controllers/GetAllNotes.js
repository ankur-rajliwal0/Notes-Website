const Note = require("../model/NoteModel");
const mongoose = require("mongoose");

async function GetallNotes(req, res) {
  try {
    const AllNotes = await Note.find();
    if (!AllNotes) {
      return res.status(404).json({ message: "Notes are not avlable" });
    }
    return res.status(201).json({ message: "Notes Found Sucess", AllNotes });
  } catch (err) {
    return res.status(500).json({ message: "internal server error", err });
  }
}
module.exports = GetallNotes;
