// server10.js
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://jhansirambha:J05%407@collegetalenthub.47hm9a4.mongodb.net/student");

const StudentSchema = new mongoose.Schema({
  email: { type: String, required: true, match: /\S+@\S+\.\S+/ },
  age: { type: Number, min: 18, max: 60 }
});

const Student = mongoose.model("Student", StudentSchema);

async function insertInvalid() {
  try {
    await Student.create({ email: "something@domain.com", age: 22 });
  } catch (err) {
    console.error("Validation error:", err.message);
  }
}

insertInvalid();
