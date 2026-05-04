const requireRole = (...roles) => (req, res, next) => {
  const currentRole = req.userType === "admin" ? req.user?.role : req.userType;

  if (!req.user || !roles.includes(currentRole)) {
    return res.status(403).json({
      success: false,
      message: "You do not have permission to access this resource",
    });
  }

  next();
};

module.exports = {
  requireRole,
};
