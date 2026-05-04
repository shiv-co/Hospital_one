const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Patient = require("../models/Patient");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let user = null;
    if (decoded.userType === "admin") {
      user = await Admin.findById(decoded.id).select("-password");
    } else if (decoded.userType === "patient") {
      user = await Patient.findById(decoded.id).select("-password");
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authenticated user no longer exists",
      });
    }

    req.user = user;
    req.userType = decoded.userType;
    req.admin = decoded.userType === "admin" ? user : null;
    req.patient = decoded.userType === "patient" ? user : null;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Authentication token is invalid",
    });
  }
};

module.exports = {
  authenticate,
  protect: authenticate,
};
