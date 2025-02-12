import axios from "axios";
import React, { useEffect, useState } from "react";

function AddNote() {
  const [subject, setSubject] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState([]); // Store multiple notes

  // Fetch all notes from backend
  const GetData = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/v1/getNotes");
      setNotes(response.data.AllNotes); // Store the array of notes
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // Fetch notes when component loads
  useEffect(() => {
    GetData();
  }, []);

  // Delete note function
  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:4000/api/v1/Delete/${id}`
      );

      if (response.status === 200) {
        setMessage("Note deleted successfully!");

        setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));

        // setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
      } else {
        setMessage(response.data.message || "Failed to delete note.");
      }
    } catch (err) {
      console.error("Error deleting note:", err.response?.data || err);
      setMessage(err.response?.data?.message || "Error deleting note.");
    }
  };

  // Handle note submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:4000/api/v1/addnote",
        {
          Category: subject,
          Description: note,
        }
      );

      if (response.status === 201 || response.status === 200) {
        setMessage("Note saved successfully!");
        setSubject("");
        setNote("");
        GetData(); // Refresh notes list after adding
      } else {
        setMessage("Failed to save note.");
      }
    } catch (error) {
      console.error("Error saving note:", error);
      setMessage("Error saving note.");
    }
  };

  return (
    <div className="bg-[#FFFDED] min-h-screen w-full flex flex-col items-center py-10">
      <h1 className="text-[20px] font-bold">NotePad</h1>

      {message && <p className="mt-4 text-lg font-semibold">{message}</p>}

      <div className="flex w-[70%] gap-4">
        {/* Form for Adding Notes */}
        <form
          onSubmit={handleSubmit}
          className="border border-amber-300 p-5 rounded-xl shadow-lg w-[60%] max-w-[950px] bg-white"
        >
          <input
            type="text"
            placeholder="Subject"
            className="w-full p-2 mb-4 border border-gray-300 rounded-md"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
          <textarea
            className="w-full h-[30vh] p-2 border border-gray-300 rounded-xl"
            placeholder="Your Notes here"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            required
          ></textarea>
          <button
            type="submit"
            className="w-full mt-4 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
          >
            Save Note
          </button>
        </form>

        {/* Display Notes */}
        <div className="w-[40%] border p-4 bg-white rounded-xl shadow-lg overflow-scroll h-[60vh]">
          <h2 className="font-bold text-[22px] mb-4">Your Notes</h2>
          {notes.length > 0 ? (
            notes.map((noteItem) => (
              <div
                key={noteItem._id}
                className="mb-3 p-3 border rounded-lg bg-gray-100"
              >
                <p className="font-semibold">📌 {noteItem.Category}</p>
                <p>{noteItem.Description}</p>
                <button
                  onClick={() => handleDelete(noteItem._id)}
                  className="mt-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>No notes available.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddNote;
