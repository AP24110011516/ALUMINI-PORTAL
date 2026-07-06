import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    batch: {
      type: Number,
    },
    collegeId: {
      type: String,
      unique: true,
    },
    name: {
      type: String,
    },
    personalEmailId: {
      type: String,
    },
    program: {
      type: String,
    },
    branch: {
      type: String,
    },
    school: {
      type: String,
    },
    collegeEmailId: {
      type: String,
    },
    gender: {
      type: String,
    },
    dob: {
      type: Date,
    },
    mobileNumber: {
      type: String,
    },
    cgpa: {
      type: Number,
      min: 1,
      max: 10,
    },
    salary: {
      type: Number,
      default: null,
    },
    placementCompanyDetails: {
      type: String,
      default: null,
    },
    higherStudies: {
      type: String,
      default: null,
    },
    linkedinUrl: {
      type: String,
      default: null,
    },
    alumniPortalRegistered: {
      type: Boolean,
    },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
