const MedicalRecord = require("../models/MedicalRecord");

const medicalRecordPopulate = {
  path: "patientId",
  select: "name email phone dateOfBirth gender",
};

const createMedicalRecord = async (req, res, next) => {
  try {
    const record = await MedicalRecord.create({
      patientId: req.body.patientId,
      doctorNotes: req.body.doctorNotes,
      diagnosis: req.body.diagnosis,
      prescription: req.body.prescription,
      visitDate: req.body.visitDate,
    });

    await record.populate(medicalRecordPopulate);

    res.status(201).json({
      success: true,
      message: "Medical record created successfully",
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

const getPatientMedicalRecords = async (req, res, next) => {
  try {
    const records = await MedicalRecord.find({ patientId: req.patient._id })
      .populate(medicalRecordPopulate)
      .sort({ visitDate: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

const getMedicalRecordsByPatient = async (req, res, next) => {
  try {
    const records = await MedicalRecord.find({ patientId: req.params.patientId })
      .populate(medicalRecordPopulate)
      .sort({ visitDate: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMedicalRecord,
  getPatientMedicalRecords,
  getMedicalRecordsByPatient,
};
