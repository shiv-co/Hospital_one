const mongoose = require("mongoose");
const app = require("../server");
const { runApiSuite } = require("./runApiSuite");

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Report API", () => {
  test("medical report upload passes", async () => {
    const results = await runApiSuite(app);
    expect(results.uploadMedicalReport.passed).toBe(true);
  });
});
