const express = require("express");
const path = require("path");
const uploadRoute = require("./routes/upload");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));

app.use("/", uploadRoute);

module.exports = app;