
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  async function loadStudents() {
    try {
      setError("");

      const response = await fetch("/api/students");

      if (!response.ok) {
        throw new Error("Unable to retrieve students.");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function addStudent(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim()) return;

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Could not add student.");
      }

      setName("");
      setEmail("");

      await loadStudents();
    } catch (err) {
      setError(err.message || "Failed to add student.");
    } finally {
      setSubmitting(false);
    }
  }

  async function deleteStudent(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      setError("");

      const response = await fetch(`/api/students?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete student.");
      }

      await loadStudents();
    } catch (err) {
      setError(err.message || "Failed to delete student.");
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const firstLetter = (name) =>
    name?.charAt(0).toUpperCase() || "?";

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>StudentHub</h2>
            <span>Management System</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          <button
            className={`nav-item ${
              activePage === "Dashboard" ? "active" : ""
            }`}
            onClick={() => setActivePage("Dashboard")}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={`nav-item ${
              activePage === "Students" ? "active" : ""
            }`}
            onClick={() => setActivePage("Students")}
          >
            <span>♙</span> Students
          </button>

          <button
            className={`nav-item ${
              activePage === "About" ? "active" : ""
            }`}
            onClick={() => setActivePage("About")}
          >
            <span>ⓘ</span> About
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="profile-avatar">S</div>
            <div>
              <strong>Administrator</strong>
              <span>Student Portal</span>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="breadcrumb">
              Workspace / {activePage}
            </p>
            <h1>{activePage}</h1>
          </div>

          <div className="topbar-right">
            <span className="system-status">
              <span className="status-dot"></span>
              System Online
            </span>
            <div className="top-avatar">A</div>
          </div>
        </header>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {activePage === "Dashboard" && (
          <>
            {/* WELCOME */}
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">
                  STUDENT MANAGEMENT PORTAL
                </span>
                <h2>Welcome back, Administrator!</h2>
                <p>
                  Manage your student records efficiently
                  and keep everything organized.
                </p>
              </div>

              <div className="welcome-decoration">
                <span>✦</span>
                <div>STUDENT<br />RECORDS</div>
              </div>
            </section>

            {/* STATISTICS */}
            <section className="stats-grid">

              <div className="stat-card">
                <div className="stat-icon purple">♙</div>
                <p>Total Students</p>
                <h2>{loading ? "..." : students.length}</h2>
                <span>Registered students</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">✓</div>
                <p>Database Status</p>
                <h2>{loading ? "..." : "Active"}</h2>
                <span>Student records available</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">⌁</div>
                <p>System</p>
                <h2>Online</h2>
                <span>Cloudflare Worker API</span>
              </div>

            </section>

            {/* STUDENT MANAGEMENT */}
            <section className="content-grid">

              {/* ADD STUDENT */}
              <div className="panel add-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Add New Student</h3>
                    <p>Enter student information below.</p>
                  </div>
                  <span className="heading-icon">＋</span>
                </div>

                <form onSubmit={addStudent}>

                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />

                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <button
                    className="primary-button"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "Adding..." : "+ Add Student"}
                  </button>

                </form>
              </div>

              {/* RECENT STUDENTS */}
              <div className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Student Overview</h3>
                    <p>Your registered student records.</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage("Students")}
                  >
                    View all →
                  </button>
                </div>

                {loading ? (
                  <p className="empty-state">Loading students...</p>
                ) : students.length === 0 ? (
                  <div className="empty-state">
                    <div>♙</div>
                    <h4>No students yet</h4>
                    <p>Add your first student to get started.</p>
                  </div>
                ) : (
                  <div className="student-preview">
                    {students.slice(0, 4).map((student) => (
                      <div className="preview-item" key={student.id}>
                        <div className="student-avatar">
                          {firstLetter(student.name)}
                        </div>

                        <div className="preview-info">
                          <strong>{student.name}</strong>
                          <span>{student.email}</span>
                        </div>

                        <span className="student-status">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </section>
          </>
        )}

        {/* STUDENTS PAGE */}
        {activePage === "Students" && (
          <section className="panel directory-panel">
            <div className="panel-heading">
              <div>
                <h3>Student Directory</h3>
                <p>Manage all registered student records.</p>
              </div>
              <span className="count-badge">
                {students.length} Students
              </span>
            </div>

            {loading ? (
              <p className="empty-state">Loading students...</p>
            ) : students.length === 0 ? (
              <div className="empty-state">
                <div>♙</div>
                <h4>No students found</h4>
                <p>Add a student from the Dashboard.</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>STUDENT</th>
                      <th>EMAIL ADDRESS</th>
                      <th>STATUS</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id}>
                        <td>#{student.id}</td>

                        <td>
                          <div className="table-student">
                            <div className="student-avatar">
                              {firstLetter(student.name)}
                            </div>
                            <strong>{student.name}</strong>
                          </div>
                        </td>

                        <td>{student.email}</td>

                        <td>
                          <span className="student-status">
                            Active
                          </span>
                        </td>

                        <td>
                          <button
                            className="delete-button"
                            onClick={() => deleteStudent(student.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* ABOUT PAGE */}
        {activePage === "About" && (
          <section className="panel about-panel">
            <div className="about-icon">S</div>
            <h2>About StudentHub</h2>
            <p>
              StudentHub is a simple full-stack student
              management system developed for SSE3308
              Web Application Development.
            </p>

            <div className="technology-list">
              <span>React.js</span>
              <span>Cloudflare Workers</span>
              <span>D1 SQLite</span>
              <span>Drizzle ORM</span>
            </div>
          </section>
        )}

        <footer className="footer">
          <span>© 2026 StudentHub</span>
          <span>Developed for SSE3308 • Week 11 Lab</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
