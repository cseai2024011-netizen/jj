const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
require("dotenv").config();

const { analyzeFairness } = require("./services/fairness");
const { generateAIReport } = require("./services/ai");

const app = express();

// view engine
app.set("view engine", "ejs");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// file upload config
const upload = multer({ dest: "uploads/" });

// home page
app.get("/", (req, res) => {
  res.render("index");
});

// upload route
app.post("/upload", upload.single("csvfile"), async (req, res) => {
  if (!req.file) {
    return res.send("Error: No file uploaded. Please select a CSV file.");
  }

  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      try {
        const protectedAttr = req.body.protected;
        const target = req.body.target;
        const positive = req.body.positive;

        const metrics = analyzeFairness(
          results,
          protectedAttr,
          target,
          positive
        );

        const aiReport = await generateAIReport(metrics);

        res.render("result", { metrics, aiReport });
      } catch (err) {
        res.send("Error: " + err.message);
      }
    });
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on http://localhost:${process.env.PORT}`)
);