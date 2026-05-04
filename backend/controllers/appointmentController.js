const Appointment = require("../models/Appointment");

const appointmentPopulate = [
  { path: "patientId", select: "name email phone" },
  { path: "serviceId", select: "name price duration" },
];

const createAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.create({
      patientId: req.patient._id,
      serviceId: req.body.serviceId,
      appointmentDate: req.body.appointmentDate,
      appointmentTime: req.body.appointmentTime,
      symptoms: req.body.symptoms,
    });

    await appointment.populate(appointmentPopulate);

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

const getPatientAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ patientId: req.patient._id })
      .populate(appointmentPopulate)
      .sort({ appointmentDate: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

const getAdminAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate(appointmentPopulate)
      .sort({ appointmentDate: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

const updateAppointmentStatus = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    ).populate(appointmentPopulate);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Appointment status updated successfully",
      data: appointment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
  getPatientAppointments,
  getAdminAppointments,
  updateAppointmentStatus,
};
