import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  brand:     { type: String, required: true },
  model:     { type: String, required: true },
  year:      { type: Number, required: true },
  price:     { type: Number, required: true },
  image:     { type: String },
  owner:     { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("Car", carSchema);
