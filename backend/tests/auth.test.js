const mongoose = require("mongoose");
const app = require("../server");
const { runApiSuite } = require("./runApiSuite");

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Auth API", () => {
  test("admin signup and login pass", async () => {
    const results = await runApiSuite(app);
    expect(results.adminSignup.passed).toBe(true);
    expect(results.adminLogin.passed).toBe(true);
  });

  test("patient signup and login pass", async () => {
    const results = await runApiSuite(app);
    expect(results.patientSignup.passed).toBe(true);
    expect(results.patientLogin.passed).toBe(true);
  });
});
