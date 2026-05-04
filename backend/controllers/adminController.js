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

const Admin = require("../models/Admin");

const sanitizeAdmin = (admin) => ({
  _id: admin._id,
  name: admin.name,
  email: admin.email,
  role: admin.role,
  createdAt: admin.createdAt,
});

const signupAdmin = async (req, res, next) => {
  try {
    const existingAdmin = await Admin.findOne({ email: req.body.email });

    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        message: "Admin account already exists for this email",
      });
    }

    const admin = await Admin.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
      role: req.body.role || "admin",
    });

    res.status(201).json({
      success: true,
      message: "Admin account created successfully",
      token: buildToken(admin, "admin"),
      data: sanitizeAdmin(admin),
    });
  } catch (error) {
    next(error);
  }
};

const loginAdmin = async (req, res, next) => {
  try {
    const admin = await Admin.findOne({ email: req.body.email });

    if (!admin || !(await admin.comparePassword(req.body.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    res.status(200).json({
      success: true,
      message: "Admin login successful",
      token: buildToken(admin, "admin"),
      data: sanitizeAdmin(admin),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signupAdmin,
  loginAdmin,
};
