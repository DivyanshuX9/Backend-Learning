import mongoose from "mongoose";

import { Todo } from "./models/Todo.js";
let a = await mongoose.connect("mongodb://localhost:27017/todo");
const port = 3000;
import express from "express";
let app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/", (req, res) => {
  const todo = new Todo.create({
    title: "My first todo",
    desc: "Description of this todo",
    isDone: false,
    days:3
  });
  todo.save();

});

app.listen(port, () => {
  console.log(`Server is on ${port}`);
});
