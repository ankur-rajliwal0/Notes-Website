const express = require("express");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
const Port = process.env.Port || 4000;
const ConnectDb = require("./db/connect.js");
const dotenv = require("dotenv");
const NotesRoute = require("./Routes/NotesRoute.js");

dotenv.config();

// middlewares
app.use(cors());
app.use(express.json());
app.use("/api/v1", NotesRoute);

// database connection
ConnectDb();

// Listen on the correct port
app.listen(Port, () => {
  console.log(`App is listening on port ${Port}`);
});
