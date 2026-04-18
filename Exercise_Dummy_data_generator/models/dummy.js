import mongoose from "mongoose";

const dummySchema = new mongoose.Schema({
  name: String,
  salary: Number,
  city: String,
  isManager: Boolean
});

export const Dummy = mongoose.model("Dummy", dummySchema);
