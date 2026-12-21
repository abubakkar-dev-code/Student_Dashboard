import Student from "../models/students.model.js";

export const createStudent = async (req, res) => {
  try {
    const { name, rollNo, age, className, marks } = req.body;
    if (!name || !rollNo || !age || !className || !marks) {
      return res.status(400).json({
        success: false,
        message: "Please provide all the required fields",
      });
    }
    const existingStudent = await Student.findOne({ name, rollNo });
    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "student already exists",
        data: existingStudent,
      });
    }
    const newStudent = await Student.create({
      name,
      rollNo,
      age,
      className,
      marks,
    });
    return res.status(201).json({
      success: true,
      message: `New Student created sucessfully`,
      data: newStudent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Internal server error ${error?.message || "something went wrong"}`,
    });
  }
};

export const getAllStudent = async (req, res) => {
  try {
    const allStudents = await Student.find();
    if (allStudents.length === 0) {
      res.status(404).json({
        success: false,
        message: `No Products found`,
      });
    }
    return res.status(200).json({
      success: true,
      message: `Students data fetched sucessfully`,
      data: allStudents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Internal server error ${error?.message || "something went wrong"}`,
    });
  }
};
