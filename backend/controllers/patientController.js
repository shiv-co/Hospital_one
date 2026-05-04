const jwt = require("jsonwebtoken");

const buildToken = (user, userType) =>
  jwt.sign(
    {
      id: user._id,
      email: user.email,
      userType,
      role: user.role || userType,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );

const Patient = require("../models/Patient");

const sanitizePatient = (patient) => ({
  _id: patient._id,
  name: patient.name,
  email: patient.email,
  phone: patient.phone,
  dateOfBirth: patient.dateOfBirth,
  gender: patient.gender,
  createdAt: patient.createdAt,
});

const signupPatient = async (req, res, next) => {
  try {
    const existingPatient = await Patient.findOne({ email: req.body.email });

    if (existingPatient) {
      return res.status(409).json({
        success: false,
        message: "Patient account already exists for this email",
      });
    }

    const patient = await Patient.create({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      password: req.body.password,
      dateOfBirth: req.body.dateOfBirth,
      gender: req.body.gender,
    });

    res.status(201).json({
      success: true,
      message: "Patient account created successfully",
      token: buildToken(patient, "patient"),
      data: sanitizePatient(patient),
    });
  } catch (error) {
    next(error);
  }
};

const loginPatient = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ email: req.body.email });

    if (!patient || !(await patient.comparePassword(req.body.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid patient credentials",
      });
    }

    res.status(200).json({
      success: true,
      message: "Patient login successful",
      token: buildToken(patient, "patient"),
      data: sanitizePatient(patient),
    });
  } catch (error) {
    next(error);
  }
};

const getPatientProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    data: sanitizePatient(req.patient),
  });
};

module.exports = {
  signupPatient,
  loginPatient,
  getPatientProfile,
};
