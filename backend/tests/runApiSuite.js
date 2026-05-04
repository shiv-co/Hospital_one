const path = require("path");
const request = require("supertest");
const Admin = require("../models/Admin");
const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const MedicalRecord = require("../models/MedicalRecord");
const MedicalReport = require("../models/MedicalReport");
const Service = require("../models/Service");

const reportFixturePath = path.join(__dirname, "fixtures", "report-sample.pdf");

const cleanupRunData = async (runId) => {
  const admin = await Admin.findOne({ email: `admin.${runId}@example.com` }).select("_id");
  const patient = await Patient.findOne({ email: `patient.${runId}@example.com` }).select("_id");
  const services = await Service.find({ name: new RegExp(`^Test Service ${runId}`) }).select("_id");

  const patientIds = patient ? [patient._id] : [];
  const serviceIds = services.map((service) => service._id);

  if (patientIds.length) {
    await Promise.all([
      Appointment.deleteMany({ patientId: { $in: patientIds } }),
      MedicalRecord.deleteMany({ patientId: { $in: patientIds } }),
      MedicalReport.deleteMany({ patientId: { $in: patientIds } }),
    ]);
  }

  if (serviceIds.length) {
    await Appointment.deleteMany({ serviceId: { $in: serviceIds } });
  }

  await Promise.all([
    Service.deleteMany({ _id: { $in: serviceIds } }),
    Admin.deleteMany({ email: `admin.${runId}@example.com` }),
    Patient.deleteMany({ email: `patient.${runId}@example.com` }),
  ]);
};

const toResult = (passed, statusCode, details) => ({ passed, statusCode, details });

async function runApiSuite(app) {
  const runId = Date.now().toString();
  const results = {};
  let adminToken = "";
  let patientToken = "";
  let patientId = "";
  let serviceId = "";

  try {
    await cleanupRunData(runId);

    const adminSignupPayload = {
      name: "Template Admin",
      email: `admin.${runId}@example.com`,
      password: "Password123",
      role: "admin",
    };

    const adminSignupResponse = await request(app).post("/api/admin/signup").send(adminSignupPayload);
    adminToken = adminSignupResponse.body.token;
    results.adminSignup = toResult(adminSignupResponse.status === 201 && !!adminToken, adminSignupResponse.status, adminSignupResponse.body.message);

    const adminLoginResponse = await request(app)
      .post("/api/admin/login")
      .send({ email: adminSignupPayload.email, password: adminSignupPayload.password });
    adminToken = adminLoginResponse.body.token;
    results.adminLogin = toResult(adminLoginResponse.status === 200 && !!adminToken, adminLoginResponse.status, adminLoginResponse.body.message);

    const patientSignupPayload = {
      name: "Template Patient",
      email: `patient.${runId}@example.com`,
      phone: "+919999999999",
      password: "Password123",
      dateOfBirth: "1990-01-01",
      gender: "male",
    };

    const patientSignupResponse = await request(app).post("/api/patients/signup").send(patientSignupPayload);
    patientToken = patientSignupResponse.body.token;
    patientId = patientSignupResponse.body.data?._id;
    results.patientSignup = toResult(patientSignupResponse.status === 201 && !!patientToken, patientSignupResponse.status, patientSignupResponse.body.message);

    const patientLoginResponse = await request(app)
      .post("/api/patients/login")
      .send({ email: patientSignupPayload.email, password: patientSignupPayload.password });
    patientToken = patientLoginResponse.body.token;
    results.patientLogin = toResult(patientLoginResponse.status === 200 && !!patientToken, patientLoginResponse.status, patientLoginResponse.body.message);

    const servicePayload = {
      name: `Test Service ${runId}`,
      description: "Routine consultation for automated testing",
      price: 500,
      duration: 30,
    };

    const createServiceResponse = await request(app)
      .post("/api/services")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(servicePayload);
    serviceId = createServiceResponse.body.data?._id;

    const getServicesResponse = await request(app).get("/api/services");
    results.getServices = toResult(
      createServiceResponse.status === 201 && getServicesResponse.status === 200 && Array.isArray(getServicesResponse.body.data),
      getServicesResponse.status,
      `services: ${getServicesResponse.body.count || 0}`
    );

    const appointmentResponse = await request(app)
      .post("/api/appointments")
      .set("Authorization", `Bearer ${patientToken}`)
      .send({
        serviceId,
        appointmentDate: "2026-04-20",
        appointmentTime: "10:30",
        symptoms: "Fever and headache",
      });
    results.createAppointment = toResult(appointmentResponse.status === 201, appointmentResponse.status, appointmentResponse.body.message);

    const patientAppointmentsResponse = await request(app)
      .get("/api/appointments/patient")
      .set("Authorization", `Bearer ${patientToken}`);
    const adminAppointmentsResponse = await request(app)
      .get("/api/appointments/admin")
      .set("Authorization", `Bearer ${adminToken}`);
    results.getAppointments = toResult(
      patientAppointmentsResponse.status === 200 && adminAppointmentsResponse.status === 200,
      adminAppointmentsResponse.status,
      `patient: ${patientAppointmentsResponse.body.count || 0}, admin: ${adminAppointmentsResponse.body.count || 0}`
    );

    const recordResponse = await request(app)
      .post("/api/medical-records")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        patientId,
        doctorNotes: "Patient evaluated during automated test",
        diagnosis: "Viral fever",
        prescription: "Rest and hydration",
        visitDate: "2026-04-20",
      });

    const patientMedicalHistoryResponse = await request(app)
      .get("/api/medical-records/patient")
      .set("Authorization", `Bearer ${patientToken}`);
    results.getMedicalHistory = toResult(
      recordResponse.status === 201 && patientMedicalHistoryResponse.status === 200,
      patientMedicalHistoryResponse.status,
      `records: ${patientMedicalHistoryResponse.body.count || 0}`
    );

    const reportUploadResponse = await request(app)
      .post("/api/reports/upload")
      .set("Authorization", `Bearer ${patientToken}`)
      .field("reportTitle", `CBC Report ${runId}`)
      .attach("report", reportFixturePath);

    const patientReportsResponse = await request(app)
      .get("/api/reports/patient")
      .set("Authorization", `Bearer ${patientToken}`);
    results.uploadMedicalReport = toResult(
      reportUploadResponse.status === 201 && patientReportsResponse.status === 200,
      patientReportsResponse.status,
      `reports: ${patientReportsResponse.body.count || 0}`
    );
  } catch (error) {
    results.unexpectedFailure = toResult(false, 500, error.message);
  } finally {
    await cleanupRunData(runId);
  }

  return results;
}

module.exports = {
  runApiSuite,
};
