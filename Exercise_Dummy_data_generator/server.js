import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import { Dummy } from "./models/dummy.js";

const app = express();
const port = 3000;

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));
app.set("view engine", "ejs");

await mongoose.connect("mongodb://localhost:27017/Dummy");

const names = ['Harry','Divyanshu','Nimtin','Saumyarup'];
const cities = ["New York",'Denver','Banglore','North Dakota'];

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/generate", async (req, res) => {
  try {
    const todo = await Dummy.create({
      name: names[Math.floor(Math.random() * names.length)],
      salary: Math.floor(Math.random() * 100000),
      city: cities[Math.floor(Math.random() * cities.length)],
      isManager: Math.random() < 0.5
    });
    res.json(todo);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.get("/clear", async (req, res) => {
  try {
    const latest = await Dummy.findOne().sort({ _id: -1 }); // most recent
    if (latest) {
      await Dummy.deleteOne({ _id: latest._id });
      res.send(`Deleted:\n${JSON.stringify(latest, null, 2)}`);
    } else {
      res.send("No data to delete.");
    }
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
