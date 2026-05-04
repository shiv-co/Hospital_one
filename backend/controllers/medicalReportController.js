const path = require("path");
const MedicalReport = require("../models/MedicalReport");

const reportPopulate = {
  path: "patientId",
  select: "name email phone",
};

const uploadMedicalReport = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Report file is required",
      });
    }

    const report = await MedicalReport.create({
      patientId: req.patient._id,
      reportTitle: req.body.reportTitle,
      reportFileUrl: `/api/reports/file/${req.file.filename}`,
    });

    await report.populate(reportPopulate);

    res.status(201).json({
      success: true,
      message: "Medical report uploaded successfully",
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

const getPatientReports = async (req, res, next) => {
  try {
    const reports = await MedicalReport.find({ patientId: req.patient._id })
      .populate(reportPopulate)
      .sort({ uploadedAt: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminReports = async (req, res, next) => {
  try {
    const reports = await MedicalReport.find()
      .populate(reportPopulate)
      .sort({ uploadedAt: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};

const accessMedicalReportFile = async (req, res, next) => {
  try {
    const report = await MedicalReport.findOne({
      reportFileUrl: `/api/reports/file/${req.params.filename}`,
    });

    if (!report) {
      return res.status(404).json({ success: false, message: "Medical report not found" });
    }

    const isAdmin = req.userType === "admin";
    const isOwner = req.userType === "patient" && String(report.patientId) === String(req.patient._id);

    if (!isAdmin && !isOwner) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this report",
      });
    }

    const filePath = path.join(__dirname, "..", "uploads", "reports", req.params.filename);
    return res.sendFile(filePath);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadMedicalReport,
  getPatientReports,
  getAdminReports,
  accessMedicalReportFile,
};
