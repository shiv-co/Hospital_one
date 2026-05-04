import { Link } from "react-router-dom";

function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-cloud to-skysoft px-4 py-10 sm:px-6">
      <div className="section-shell">
        <div className="glass-card mx-auto max-w-3xl p-8 sm:p-10">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
            Admin Dashboard
          </span>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Admin entry is ready.</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slategray">
            The admin login flow now lands on a valid route instead of a broken page. If you want, we can build the
            full administrative dashboard next.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to="/" className="btn-primary">
              Return Home
            </Link>
            <Link to="/admin-login" className="btn-secondary">
              Back to Admin Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default AdminDashboardPage;
