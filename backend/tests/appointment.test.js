const mongoose = require("mongoose");
const app = require("../server");
const { runApiSuite } = require("./runApiSuite");

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Appointment API", () => {
  test("services and appointments pass", async () => {
    const results = await runApiSuite(app);
    expect(results.getServices.passed).toBe(true);
    expect(results.createAppointment.passed).toBe(true);
    expect(results.getAppointments.passed).toBe(true);
  });

  test("medical history pass", async () => {
    const results = await runApiSuite(app);
    expect(results.getMedicalHistory.passed).toBe(true);
  });
});
