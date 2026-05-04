import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import { API_ORIGIN, appointmentsApi, getApiErrorMessage, recordsApi, reportsApi } from "../api/apiClient";
import { useAuth } from "../contexts/AuthContext";

function PatientDashboardPage() {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [records, setRecords] = useState([]);
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");
  const [uploadState, setUploadState] = useState({
    reportTitle: "",
    reportFile: null,
    error: "",
    success: "",
    isSubmitting: false,
  });

  const summary = useMemo(
    () => [
      { label: "Appointments", value: appointments.length },
      { label: "Medical Records", value: records.length },
      { label: "Reports", value: reports.length },
    ],
    [appointments.length, records.length, reports.length]
  );

  const loadDashboard = async () => {
    try {
      setIsLoading(true);
      const [appointmentData, recordData, reportData] = await Promise.all([
        appointmentsApi.getMine(),
        recordsApi.getMine(),
        reportsApi.getMine(),
      ]);

      setAppointments(appointmentData);
      setRecords(recordData);
      setReports(reportData);
      setDashboardError("");
    } catch (error) {
      setDashboardError(getApiErrorMessage(error, "Unable to load your dashboard right now."));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleUploadChange = (event) => {
    const { name, value, files } = event.target;

    setUploadState((current) => ({
      ...current,
      [name]: files ? files[0] : value,
      error: "",
      success: "",
    }));
  };

  const handleUploadSubmit = async (event) => {
    event.preventDefault();

    if (!uploadState.reportTitle.trim()) {
      setUploadState((current) => ({ ...current, error: "Report title is required." }));
      return;
    }

    if (!uploadState.reportFile) {
      setUploadState((current) => ({ ...current, error: "Please choose a report file to upload." }));
      return;
    }

    try {
      setUploadState((current) => ({ ...current, isSubmitting: true, error: "", success: "" }));

      const payload = new FormData();
      payload.append("reportTitle", uploadState.reportTitle);
      payload.append("report", uploadState.reportFile);

      const response = await reportsApi.upload(payload);

      setUploadState({
        reportTitle: "",
        reportFile: null,
        error: "",
        success: response.message || "Medical report uploaded successfully.",
        isSubmitting: false,
      });

      await loadDashboard();
    } catch (error) {
      setUploadState((current) => ({
        ...current,
        isSubmitting: false,
        error: getApiErrorMessage(error, "Unable to upload your report right now."),
      }));
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="bg-gradient-to-b from-white via-cloud to-white">
        <section className="section-shell section-spacing">
          <div id="profile" className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-card p-8 sm:p-10">
              <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Patient Dashboard
              </span>
              <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Welcome back, {currentUser?.name}.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slategray">
                View your appointments, revisit medical history, and upload reports from one calm, organized place.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {summary.map((item) => (
                  <div key={item.label} className="rounded-3xl bg-cloud p-5 transition duration-300 hover:-translate-y-1 hover:shadow-card">
                    <p className="text-sm text-slategray">{item.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-ink">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-lg font-semibold text-primary">
                  {currentUser?.name?.slice(0, 1)?.toUpperCase() || "P"}
                </span>
                <div>
                  <p className="text-lg font-semibold text-ink">{currentUser?.name}</p>
                  <p className="text-sm text-slategray">{currentUser?.email}</p>
                </div>
              </div>
              <div className="mt-8 space-y-4 text-sm">
                <div>
                  <p className="text-slategray">Phone</p>
                  <p className="mt-1 font-medium text-ink">{currentUser?.phone || "Not available"}</p>
                </div>
                <div>
                  <p className="text-slategray">Date of Birth</p>
                  <p className="mt-1 font-medium text-ink">{currentUser?.dateOfBirth ? new Date(currentUser.dateOfBirth).toLocaleDateString() : "Not available"}</p>
                </div>
                <div>
                  <p className="text-slategray">Gender</p>
                  <p className="mt-1 font-medium capitalize text-ink">{currentUser?.gender || "Not available"}</p>
                </div>
              </div>
            </div>
          </div>

          {dashboardError && <div className="status-message mt-6 bg-red-50 text-red-600">{dashboardError}</div>}

          {isLoading ? (
            <div className="glass-card mt-8 flex items-center justify-center px-6 py-10 text-primary">
              <LoadingSpinner label="Loading your dashboard" />
            </div>
          ) : (
            <div className="mt-8 grid gap-6">
              <section id="appointments" className="glass-card p-8">
                <h2 className="text-2xl font-semibold text-ink">Appointments</h2>
                <p className="mt-2 text-sm leading-7 text-slategray">Track your upcoming and previous consultations.</p>
                <div className="mt-6 grid gap-4">
                  {appointments.length === 0 ? (
                    <EmptyState title="No appointments yet" copy="Once you book a consultation, it will appear here with service and status details." />
                  ) : (
                    appointments.map((appointment) => (
                      <article key={appointment._id} className="rounded-3xl border border-slate-100 bg-cloud p-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-lg font-semibold text-ink">{appointment.serviceId?.name || "Consultation"}</p>
                            <p className="mt-1 text-sm text-slategray">
                              {new Date(appointment.appointmentDate).toLocaleDateString()} at {appointment.appointmentTime}
                            </p>
                          </div>
                          <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-primary">
                            {appointment.status}
                          </span>
                        </div>
                        {appointment.symptoms && <p className="mt-4 text-sm leading-7 text-slategray">{appointment.symptoms}</p>}
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section id="medical-history" className="glass-card p-8">
                <h2 className="text-2xl font-semibold text-ink">Medical History</h2>
                <p className="mt-2 text-sm leading-7 text-slategray">Your doctor notes, diagnoses, and prescriptions appear here.</p>
                <div className="mt-6 grid gap-4">
                  {records.length === 0 ? (
                    <EmptyState title="No medical history yet." copy="Medical records will appear here after your consultations are added by the clinic." />
                  ) : (
                    records.map((record) => (
                      <article key={record._id} className="rounded-3xl border border-slate-100 bg-cloud p-5">
                        <p className="text-sm text-slategray">{new Date(record.visitDate).toLocaleDateString()}</p>
                        <h3 className="mt-2 text-lg font-semibold text-ink">{record.diagnosis}</h3>
                        <p className="mt-3 text-sm leading-7 text-slategray">{record.doctorNotes}</p>
                        <p className="mt-3 text-sm font-medium text-primary">Prescription: {record.prescription}</p>
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section id="reports" className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <div className="glass-card p-8">
                  <h2 className="text-2xl font-semibold text-ink">Uploaded Reports</h2>
                  <p className="mt-2 text-sm leading-7 text-slategray">Access your report history and open uploaded files securely.</p>
                  <div className="mt-6 grid gap-4">
                    {reports.length === 0 ? (
                      <EmptyState title="No medical reports uploaded." copy="Upload reports here so they’re ready for future appointments and review." />
                    ) : (
                      reports.map((report) => (
                        <article key={report._id} className="rounded-3xl border border-slate-100 bg-cloud p-5">
                          <p className="text-lg font-semibold text-ink">{report.reportTitle}</p>
                          <p className="mt-2 text-sm text-slategray">
                            Uploaded on {new Date(report.uploadedAt || report.createdAt).toLocaleDateString()}
                          </p>
                          <a
                            href={`${API_ORIGIN}${report.reportFileUrl}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 inline-flex text-sm font-semibold text-primary transition hover:text-blue-700"
                          >
                            Open report
                          </a>
                        </article>
                      ))
                    )}
                  </div>
                </div>

                <div id="upload-report" className="glass-card p-8">
                  <h2 className="text-2xl font-semibold text-ink">Upload Report</h2>
                  <p className="mt-2 text-sm leading-7 text-slategray">
                    Add a report title and PDF or image file for your records.
                  </p>

                  <form className="mt-6 grid gap-4" onSubmit={handleUploadSubmit}>
                    <label className="grid gap-2 text-sm font-medium text-ink">
                      Report Title
                      <input
                        type="text"
                        name="reportTitle"
                        value={uploadState.reportTitle}
                        onChange={handleUploadChange}
                        placeholder="e.g. Blood Test - March"
                        className="input-field"
                      />
                    </label>

                    <label className="grid gap-2 text-sm font-medium text-ink">
                      Report File
                      <input type="file" name="reportFile" onChange={handleUploadChange} className="input-field file:mr-3 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary" accept=".pdf,.jpg,.jpeg,.png" />
                    </label>

                    {uploadState.success && <div className="status-message bg-emerald-50 text-emerald-700">{uploadState.success}</div>}
                    {uploadState.error && <div className="status-message bg-red-50 text-red-600">{uploadState.error}</div>}

                    <button type="submit" disabled={uploadState.isSubmitting} className="btn-primary">
                      {uploadState.isSubmitting ? <LoadingSpinner label="Uploading Report" /> : "Upload Report"}
                    </button>
                  </form>
                </div>
              </section>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default PatientDashboardPage;
