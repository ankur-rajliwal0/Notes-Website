const mongoose = require("mongoose");
const dotenv = require("dotenv");

const ConnectDb = async () => {
  try {
    await mongoose.connect(process.env.url).then(() => {
      console.log("app is conneted to database sucesfully");
    });
  } catch (er) {
    console.log("eror during connecting to database ");
    process.exit(1);
  }
};

module.exports = ConnectDb;
