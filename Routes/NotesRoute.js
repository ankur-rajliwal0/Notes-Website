const AddNote = require("../Controllers/AddNotes.js");
const DeleteNote = require("../Controllers/DeleteNote.js");
const GetallNotes = require("../Controllers/GetAllNotes.js");
const express = require("express");

const NotesRoute = express.Router();

NotesRoute.post("/addnote", AddNote);
NotesRoute.delete("/Delete/:id", DeleteNote);
NotesRoute.get("/getNotes", GetallNotes);

module.exports = NotesRoute;
