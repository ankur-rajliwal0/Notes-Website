const mongoose = require("mongoose");
const { type } = require("os");
const Notes = new mongoose.Schema({
  Category: {
    type: String,
  },

  Description: {
    type: String,
  },
});
const Note = mongoose.model("Notes", Notes);

module.exports = Note;
