const mongoose = require("mongoose")

const studentSchema = new mongoose.Schema({
  studentId: Number,
  name: String,
  age: Number,
  course: String,
  marks: {
    Math: Number,
    English: Number
  },
  attendance: Number
})

module.exports = mongoose.model("Student", studentSchema)