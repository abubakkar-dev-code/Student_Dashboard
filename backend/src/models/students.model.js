import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  rollNo: {
    type: String,
    required: true,
    unique: true,
  },
  age: {
    type: Number,
    required: true,
  },
  className: {
    type: String,
  },
  marks: {
    type: Number,
  },
});
const Student = mongoose.model("Student", studentSchema);
export default Student;
