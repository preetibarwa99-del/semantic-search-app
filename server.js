const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

const Document = require("./models/Document");

app.use(express.json());

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// ADD DOCUMENT (NO AI)
app.post("/add", async (req, res) => {
  const { title, content } = req.body;

  try {
    const newDoc = new Document({
      title,
      content,
      embedding: []
    });

    await newDoc.save();

    res.send("Document Added ✅");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error saving document");
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
app.post("/search", async (req, res) => {
  const { query } = req.body;

  try {
    const documents = await Document.find();

    const results = documents.filter(doc => {
  const text = (doc.title + " " + doc.content).toLowerCase();
  return text.includes(query.toLowerCase());
});
    // simple search (without AI)
    // const results = documents.filter(doc =>
    //   doc.content.toLowerCase().includes(query.toLowerCase())
    // );

    res.send(results);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error searching");
  }
});