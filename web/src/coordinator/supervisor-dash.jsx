import { useState, useEffect, useRef, Children } from "react";
import client from "../api/client";

const COMPANY_CRITERIA = [
  { field: "punctuality", label: "Punctuality" },
  { field: "communication", label: "Communication" },
  { field: "technical_skills", label: "Technical Skills" },
  { field: "teamwork", label: "Teamwork" },
  { field: "initiative", label: "Initiative" },
  { field: "overall_performance", label: "Overall Performance" },
];

const createCompanyEvaluationForm = () => ({
  punctuality: "",
  communication: "",
  technical_skills: "",
  teamwork: "",
  initiative: "",
  overall_performance: "",
  remarks: "",
});

const css = `
.sd {
  --p: #0f25a2;
  --nav: #fbfdff;
  --bg: #eef8ff;
  --card: #fff;
  --text: #0f172a;
  --muted: #64748b;
  --border: #e2e8f0;
  --green: #16a34a;
  --red: #dc2626;
  --orange: #d97706;
  --footer: #0f25a2;
}

.sd.dark {
  --bg: #0f172a;
  --card: #1e293b;
  --text: #e5e7eb;
  --muted: #94a3b8;
  --border: #334155;
}

.sd * {
  box-sizing: border-box;
}

.sd {
  font-family: Segoe UI, Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
}

.sd button,
.sd input,
.sd select {
  font: inherit;
  color: inherit;
}

.sd button {
  cursor: pointer;
}

.sd .top {
  position: fixed;
  inset: 0 auto 0 0;
  width: 340px;
  height: 100vh;
  background: var(--nav);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 0;
  padding: 32px 20px;
  z-index: 5;
  box-sizing: border-box;
}

.sd .brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  margin-bottom: 44px;
  order: 0;
}

.sd .logoicon {
  width: 64px;
  height: 64px;
  background: transparent;
  color: var(--p);
  border-radius: 0;
  display: grid;
  place-items: center;
  font-weight: bold;
  font-size: 0;
}

.sd .logoicon::before {
  content: "UIMS";
  font-size: 24px;
}

.sd .brand h3 {
  display: none;
}

.sd .brand::after {
  content: "University Internship\\AManagement System";
  white-space: pre-line;
  color: var(--p);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
}

.sd .top::before {
  content: "Dashboard";
  display: block;
  order: 1;
  width: 100%;
  padding: 12px 14px;
  margin-bottom: 22px;
  border-radius: 10px;
  background: #eff6ff;
  color: var(--p);
  font-size: 15px;
  font-weight: 500;
  box-sizing: border-box;
}

.sd .top::after {
  content: "Placement\\ALogbook\\AEvaluations\\AProfile\\ALogout";
  display: block;
  order: 2;
  white-space: pre-line;
  color: var(--muted);
  font-size: 15px;
  line-height: 64px;
}

.sd .search {
  display: none;
}

.sd .search input {
  border: 0;
  background: none;
  outline: 0;
  width: 88%;
}

.sd .actions {
  display: none;
}

.sd .icon {
  border: 1px solid var(--border);
  background: var(--card);
  border-radius: 8px;
  padding: 9px;
}

.sd .avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--p);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: bold;
}

.sd .content {
  padding: 0 10px 86px;
  max-width: none;
  margin-left: 340px;
}

.sd .content::after {
  content: "© 2026 University Information Management System (UIMS). All rights reserved.   Support   Privacy Policy";
  position: fixed;
  left: 350px;
  right: 10px;
  bottom: 10px;
  z-index: 6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 66px;
  padding: 20px 24px;
  border-radius: 12px;
  background: var(--footer);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  box-sizing: border-box;
}

.sd .header {
  display: none;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.sd .header h1 {
  margin: 0 0 5px;
  font-size: 25px;
}

.sd .muted {
  color: var(--muted);
  font-size: 13px;
}

.sd .btn {
  border: 0;
  border-radius: 8px;
  padding: 10px 15px;
  background: var(--p);
  color: #fff !important;
}

.sd .btn.secondary {
  background: var(--card);
  color: var(--text) !important;
  border: 1px solid var(--border);
}

.sd .btn:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.sd .stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-bottom: 34px;
}

.sd .stat,
.sd .card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: none;
}

.sd .stat {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  height: 118px;
  box-sizing: border-box;
}

.sd .stat span {
  color: var(--muted);
  font-size: 13px;
}

.sd .stat h2 {
  margin: 6px 0;
  font-size: 24px;
}

.sd .staticon {
  width: 48px;
  height: 48px;
  border-radius: 11px;
  background: #e8f1ff;
  color: var(--p);
  display: grid;
  place-items: center;
}

.sd .card {
  margin-bottom: 34px;
  border: 0;
}

.sd .tablewrap {
  overflow: auto;
}

.sd table {
  width: 100%;
  border-collapse: collapse;
  min-width: 760px;
}

.sd th {
  background: var(--bg);
  color: var(--muted);
  font-size: 11px;
  text-align: left;
  padding: 12px;
  text-transform: uppercase;
}

.sd td {
  padding: 13px;
  border-top: 1px solid var(--border);
  font-size: 13px;
}

.sd .person {
  display: flex;
  gap: 9px;
  align-items: center;
}

.sd .sa {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background: #e8eefb;
  color: var(--p);
  display: grid;
  place-items: center;
  font-weight: bold;
}

.sd .action {
  border: 1px solid var(--border);
  background: var(--card);
  padding: 7px 10px;
  border-radius: 6px;
}

.sd .modalbg {
  position: fixed;
  inset: 0;
  background: #0f172a99;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 20;
}

.sd .modal {
  background: var(--card);
  width: 100%;
  max-width: 560px;
  border-radius: 14px;
  max-height: 90vh;
  overflow: auto;
}

.sd .modalhead {
  padding: 18px 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
}

.sd .modalhead h3 {
  margin: 0;
}

.sd .modalbody {
  padding: 20px;
}

.sd .modalfoot {
  padding: 16px 20px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.sd .close {
  border: 0;
  background: none;
  font-size: 22px;
}

.sd .details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.sd .detail {
  background: var(--bg);
  padding: 12px;
  border-radius: 8px;
}

.sd .detail-label {
  display: block;
  color: var(--muted);
  font-size: 11px;
  margin-bottom: 4px;
}

.sd .formgroup {
  margin: 15px 0;
}

.sd .formgroup label {
  display: block;
  font-weight: bold;
  font-size: 13px;
  margin-bottom: 6px;
}

.sd .formgroup input,
.sd .formgroup select,
.sd .formgroup textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--card);
}

.sd .formgroup textarea {
  min-height: 96px;
  resize: vertical;
}

.sd .toast {
  position: fixed;
  right: 22px;
  bottom: 22px;
  background: #172033;
  color: #fff;
  padding: 13px 17px;
  border-radius: 8px;
  opacity: 0;
  transform: translateY(80px);
  transition: .25s;
  z-index: 30;
}

.sd .toast.show {
  opacity: 1;
  transform: none;
}

.sd .sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

@media(max-width:800px) {
  .sd .stats {
    grid-template-columns: 1fr;
  }

  .sd .top {
    position: sticky;
    inset: auto;
    width: auto;
    height: 70px;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0 14px;
    background: var(--card);
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }

  .sd .top::before,
  .sd .top::after,
  .sd .brand::after {
    display: none;
  }

  .sd .brand {
    flex-direction: row;
    align-items: center;
    width: auto;
    margin: 0;
  }

  .sd .logoicon {
    width: 42px;
    height: 42px;
    background: var(--p);
    color: #fff;
    border-radius: 10px;
    font-size: 0;
  }

  .sd .logoicon::before {
    content: "OUK";
    font-size: 14px;
  }

  .sd .brand h3 {
    display: block;
  }

  .sd .search,
  .sd .actions {
    display: flex;
  }

  .sd .content {
    margin-left: 0;
    padding: 16px 16px 86px;
  }

  .sd .content::after {
    left: 16px;
    right: 16px;
  }
}

@media(max-width:600px) {
  .sd .top {
    padding: 0 14px;
  }

  .sd .brand h3 {
    display: none;
  }

  .sd .content {
    padding: 18px 14px;
  }

  .sd .details {
    grid-template-columns: 1fr;
  }
}
`;

const NONE = [];
const DEFAULT_DEPARTMENTS = ["Computer Science", "Information Technology", "Business", "Science", "Education"];
const initials = (n = "") => n.split(" ").map((p) => p[0]).join("").slice(0, 2);
const EMPTY_FORM = { name: "", email: "", dept: "" };

function Modal({ title, onClose, children, footer }) {
  return (
    <div className="modalbg" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modalhead">
          <h3>{title}</h3>
          <button className="close" type="button" aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className="modalbody">{children}</div>
        <div className="modalfoot">{footer}</div>
      </div>
    </div>
  );
}

function Table({ heads, children }) {
  const empty = Children.toArray(children).length === 0;
  return (
    <div className="tablewrap">
      <table>
        <thead><tr>{heads.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {empty ? (
            <tr><td colSpan={heads.length} className="muted" style={{ textAlign: "center", padding: 32 }}>No supervisors yet.</td></tr>
          ) : children}
        </tbody>
      </table>
    </div>
  );
}

export default function SupervisorDashboard({
  initialSupervisors = NONE,
  departments = DEFAULT_DEPARTMENTS,
  onAddSupervisor,
}) {
  const [supervisors, setSupervisors] = useState(initialSupervisors);
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);
  const [modal, setModal] = useState(null); // "add" | "view"
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const timer = useRef();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setModal(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const toast = (msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastShow(false), 2800);
  };
  const match = (...vals) => vals.filter((v) => v != null).join(" ").toLowerCase().includes(query.toLowerCase());

  const totalStudents = supervisors.reduce((sum, s) => sum + (s.students || 0), 0);
  const totalActive = supervisors.reduce((sum, s) => sum + (s.active || 0), 0);
  const stats = [
    ["Supervisors", supervisors.length, "Registered supervisors", "♙"],
    ["Assigned Students", totalStudents, "Across all supervisors", "▣"],
    ["Active Placements", totalActive, "Currently supervised", "✓"],
  ];

  const openAdd = () => { setForm(EMPTY_FORM); setModal("add"); };
  const openView = (s) => { setSelected(s); setModal("view"); };

  const addSupervisor = async () => {
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name || !email || !form.dept) return toast("Complete all fields.");
    if (supervisors.some((s) => s.email?.toLowerCase() === email.toLowerCase())) return toast("A supervisor with that email already exists.");
    const draft = { name, email, dept: form.dept, students: 0, active: 0 };
    setSaving(true);
    try {
      const saved = await onAddSupervisor?.(draft);
      setSupervisors((list) => [...list, { id: email, ...draft, ...(saved || {}) }]);
      setModal(null);
      toast("Supervisor added successfully.");
    } catch {
      toast("Could not add supervisor. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`sd ${dark ? "dark" : ""}`}>
      <style>{css}</style>

      <header className="top">
        <div className="brand">
          <div className="logoicon">OUK</div>
          <h3>OUK Internship</h3>
        </div>
        <div className="search">
          <span aria-hidden="true">🔎</span>
          <label className="sr-only" htmlFor="sd-search">Search supervisor</label>
          <input id="sd-search" type="search" placeholder="Search name, department, email..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="actions">
          <button className="icon" type="button" aria-label="Toggle dark mode" onClick={() => setDark((d) => !d)}>◐</button>
          <div className="avatar">CO</div>
        </div>
      </header>

      <main className="content">
        <div className="header">
          <div>
            <h1>Supervisor Management</h1>
            <div className="muted">Manage supervisor assignments and workloads.</div>
          </div>
          <button className="btn" type="button" onClick={openAdd}>+ Add Supervisor</button>
        </div>

        <div className="stats">
          {stats.map(([label, val, sub, ic]) => (
            <div className="stat" key={label}>
              <div><span>{label}</span><h2>{val}</h2><small className="muted">{sub}</small></div>
              <div className="staticon">{ic}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <Table heads={["Name", "Department", "Email", "Students", "Active", "Action"]}>
            {supervisors.filter((s) => match(s.name, s.dept, s.email)).map((s) => (
              <tr key={s.id ?? s.email}>
                <td><div className="person"><div className="sa">{initials(s.name)}</div><b>{s.name}</b></div></td>
                <td>{s.dept}</td><td>{s.email}</td><td>{s.students ?? 0}</td><td>{s.active ?? 0}</td>
                <td><button className="action" type="button" onClick={() => openView(s)}>Manage</button></td>
              </tr>
            ))}
          </Table>
        </div>
      </main>

      {modal === "add" && (
        <Modal
          title="Add Supervisor"
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn secondary" type="button" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn" type="button" disabled={saving} onClick={addSupervisor}>{saving ? "Saving…" : "Save Supervisor"}</button>
            </>
          }
        >
          <div className="formgroup">
            <label htmlFor="sd-name">Full Name</label>
            <input id="sd-name" type="text" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="formgroup">
            <label htmlFor="sd-email">Email</label>
            <input id="sd-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="formgroup">
            <label htmlFor="sd-dept">Department</label>
            <select id="sd-dept" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })}>
              <option value="">Select department</option>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
        </Modal>
      )}

      {modal === "view" && selected && (
        <Modal
          title={selected.name}
          onClose={() => setModal(null)}
          footer={<button className="btn secondary" type="button" onClick={() => setModal(null)}>Close</button>}
        >
          <div className="details">
            {[
              ["Department", selected.dept],
              ["Email", selected.email],
              ["Assigned students", selected.students ?? 0],
              ["Active placements", selected.active ?? 0],
            ].map(([l, v]) => (
              <div className="detail" key={l}><span className="detail-label">{l}</span><b>{v}</b></div>
            ))}
          </div>
        </Modal>
      )}

      <div className={`toast ${toastShow ? "show" : ""}`}>{toastMsg}</div>
    </div>
  );
}

const textValue = (value) => {
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (!value || typeof value !== "object") return "";
  return value.full_name || value.name || value.email || "";
};

const mapAssignedStudent = (item, index) => {
  const placement = item.placement && typeof item.placement === "object" ? item.placement : {};
  const student = item.student && typeof item.student === "object" ? item.student : {};
  const fullName = [student.first_name, student.last_name].filter(Boolean).join(" ");

  return {
    id: item.placement_id ?? placement.id ?? item.id ?? index,
    student: textValue(item.student_name ?? item.full_name ?? student.full_name) || fullName || textValue(item.student) || "Assigned student",
    studentId: textValue(item.student_id ?? student.student_id),
    program: textValue(item.program ?? student.program) || "—",
    company: textValue(item.company_name ?? item.company ?? placement.company_name) || "—",
    status: textValue(item.placement_status ?? item.status ?? placement.status) || "—",
    start: textValue(item.internship_start ?? placement.internship_start),
    end: textValue(item.internship_end ?? placement.internship_end),
  };
};

const getEvaluationResults = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  throw new Error("Unexpected evaluation response: expected a results array.");
};
const getEvaluationPlacementId = (evaluation) => {
  const placement = evaluation.placement;
  return evaluation.placement_id ?? (typeof placement === "object" ? placement?.id : placement);
};
const getSupervisorScore = (evaluation) =>
  evaluation.raw_score ?? evaluation.supervisor_score ?? evaluation.score ?? evaluation.marks ?? evaluation.evaluation_score ?? evaluation.total_score;
const evaluationRequestError = (error, action) => {
  const detail = error.response?.data?.detail || error.response?.data?.error;
  if (detail) return detail;
  if (error.response) return `${action} failed (HTTP ${error.response.status}).`;
  if (error.isAxiosError) return `Could not connect to ${action.toLowerCase()}. Check your connection and try again.`;
  return error.message || `${action} failed.`;
};

export function AssignedStudentsDashboard() {
  const [students, setStudents] = useState([]);
  const [companyEvaluations, setCompanyEvaluations] = useState([]);
  const [supervisorEvaluations, setSupervisorEvaluations] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [evaluationError, setEvaluationError] = useState("");
  const [evaluationModal, setEvaluationModal] = useState(null);
  const [evaluationForm, setEvaluationForm] = useState(createCompanyEvaluationForm);
  const [savingEvaluation, setSavingEvaluation] = useState(false);
  const [supervisorEvaluationModal, setSupervisorEvaluationModal] = useState(null);
  const [supervisorEvaluationForm, setSupervisorEvaluationForm] = useState({ supervisor_score: "", remarks: "" });
  const [savingSupervisorEvaluation, setSavingSupervisorEvaluation] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const loadRef = useRef(null);
  const toastTimer = useRef(null);

  const toast = (message) => {
    setToastMsg(message);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2800);
  };

  useEffect(() => {
    let cancelled = false;
    let requestInFlight = false;
    const controller = new AbortController();

    const loadAssignedStudents = async () => {
      if (requestInFlight || cancelled) return;
      requestInFlight = true;
      setRefreshing(true);

      try {
        const [studentsResponse, evaluationsResponse] = await Promise.all([
          client.get("/logbooks/students/", {
            signal: controller.signal,
            timeout: 30000,
          }),
          client.get("/evaluations/company/", {
            signal: controller.signal,
            timeout: 30000,
          }),
          client.get("/evaluations/supervisor/", {
            signal: controller.signal,
            timeout: 30000,
          }),
        ]);
        const results = Array.isArray(studentsResponse.data)
          ? studentsResponse.data
          : studentsResponse.data?.results;
        if (!Array.isArray(results)) {
          throw new Error("Unexpected assigned-students response: expected a results array.");
        }
        const evaluations = Array.isArray(evaluationsResponse.data)
          ? evaluationsResponse.data
          : evaluationsResponse.data?.results;
        if (!Array.isArray(evaluations)) {
          throw new Error("Unexpected company-evaluations response: expected a results array.");
        }
        if (!cancelled) {
          setStudents(results.map(mapAssignedStudent));
          setCompanyEvaluations(submittedCompanyEvaluations);
          setSupervisorEvaluations(submittedSupervisorEvaluations);
          setEvaluationError(evaluationLoadErrors.join(" "));
          setError("");
        }
      } catch (requestError) {
        if (controller.signal.aborted) return;
        console.error("Could not load assigned students:", requestError);
        if (!cancelled) {
          const status = requestError.response?.status;
          setError(
            status === 401
              ? "Your session may have expired. Please sign in again."
              : status === 403
                ? "This account does not have permission to view assigned students."
                : requestError.isAxiosError
                  ? "Could not connect to the service. Check your connection and try again."
                  : requestError.message || "Could not load assigned students."
          );
        }
      } finally {
        requestInFlight = false;
        if (!cancelled) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    };

    loadRef.current = loadAssignedStudents;
    loadAssignedStudents();
    const intervalId = window.setInterval(loadAssignedStudents, 30000);

    return () => {
      cancelled = true;
      controller.abort();
      window.clearInterval(intervalId);
      clearTimeout(toastTimer.current);
      loadRef.current = null;
    };
  }, []);

  const openCompanyEvaluation = (student) => {
    const existing = companyEvaluations.find((evaluation) =>
      Number(evaluation.placement_id ?? evaluation.placement) === Number(student.id)
    );
    if (existing) {
      toast("A company evaluation has already been submitted for this student.");
      return;
    }
    setEvaluationForm(createCompanyEvaluationForm());
    setEvaluationModal(student);
  };

  const submitCompanyEvaluation = async () => {
    if (!evaluationModal) return;
    const criteria = COMPANY_CRITERIA.map(({ field }) => ({
      field,
      score: Number(evaluationForm[field]),
    }));
    if (criteria.some(({ field, score }) =>
      evaluationForm[field] === "" || !Number.isFinite(score) || score < 0 || score > 10
    )) {
      toast("Enter every company criterion from 0 to 10.");
      return;
    }
    const score = criteria.reduce((sum, item) => sum + item.score, 0);

    setSavingEvaluation(true);
    try {
      const detailedScores = Object.fromEntries(
        criteria.map(({ field, score: criterionScore }) => [field, criterionScore])
      );
      await client.post("/evaluations/company/", {
        placement: evaluationModal.id,
        ...detailedScores,
        company_score: score,
        remarks: evaluationForm.remarks.trim(),
      });
      setCompanyEvaluations((evaluations) => [
        ...evaluations,
        {
          placement_id: evaluationModal.id,
          ...detailedScores,
          company_score: score,
          total_score: score,
          remarks: evaluationForm.remarks.trim(),
        },
      ]);
      setEvaluationModal(null);
      toast("Company evaluation submitted successfully.");
    } catch (requestError) {
      console.error("Could not submit company evaluation:", requestError);
      toast(evaluationRequestError(requestError, "Submit company evaluation"));
    } finally {
      setSavingEvaluation(false);
    }
  };

  const openSupervisorEvaluation = (student) => {
    const existing = supervisorEvaluations.find((evaluation) =>
      Number(getEvaluationPlacementId(evaluation)) === Number(student.id)
    );
    if (existing) {
      toast(`Supervisor marks already submitted: ${getSupervisorScore(existing) ?? "—"}.`);
      return;
    }
    setSupervisorEvaluationForm({ supervisor_score: "", remarks: "" });
    setSupervisorEvaluationModal(student);
  };

  const submitSupervisorEvaluation = async () => {
    if (!supervisorEvaluationModal) return;
    const score = Number(supervisorEvaluationForm.supervisor_score);
    if (supervisorEvaluationForm.supervisor_score.trim() === "" || !Number.isFinite(score) || score < 0) {
      toast("Enter a valid supervisor mark of 0 or higher.");
      return;
    }

    setSavingSupervisorEvaluation(true);
    try {
      await client.post("/evaluations/supervisor/", {
        placement: supervisorEvaluationModal.id,
        raw_score: score,
        remarks: supervisorEvaluationForm.remarks.trim(),
      });
      setSupervisorEvaluations((evaluations) => [
        ...evaluations,
        {
          placement_id: supervisorEvaluationModal.id,
          raw_score: score,
          supervisor_score: score,
          remarks: supervisorEvaluationForm.remarks.trim(),
        },
      ]);
      setSupervisorEvaluationModal(null);
      toast("Supervisor marks submitted successfully.");
      loadRef.current?.();
    } catch (requestError) {
      console.error("Could not submit supervisor evaluation:", requestError);
      toast(evaluationRequestError(requestError, "Submit supervisor marks"));
    } finally {
      setSavingSupervisorEvaluation(false);
    }
  };

  const filteredStudents = students.filter((student) =>
    [student.student, student.studentId, student.program, student.company, student.status]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <div className="sd">
      <style>{css}</style>
      <header className="top">
        <div className="brand">
          <div className="logoicon">OUK</div>
          <h3>OUK Internship</h3>
        </div>
        <div className="search">
          <label className="sr-only" htmlFor="assigned-search">Search assigned students</label>
          <input
            id="assigned-search"
            type="search"
            placeholder="Search students or companies..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="actions">
          <button
            className="icon"
            type="button"
            aria-label="Refresh assigned students"
            disabled={refreshing}
            onClick={() => loadRef.current?.()}
          >
            {refreshing ? "…" : "⟳"}
          </button>
        </div>
      </header>

      <main className="content">
        <div className="header">
          <div>
            <h1>My Assigned Students</h1>
            <div className="muted">Students assigned to you for internship supervision.</div>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <div><span>Assigned Students</span><h2>{students.length}</h2></div>
            <div className="staticon">♙</div>
          </div>
        </div>

        {error && <div className="card" role="alert" style={{ padding: 16 }}>{error}</div>}
        {evaluationError && <div className="card" role="alert" style={{ padding: 16 }}>{evaluationError}</div>}

        <div className="card">
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  {["Student", "Student ID", "Program", "Company", "Placement Status", "Internship Dates", "Company Evaluation", "Supervisor Marks"].map((heading) => (
                    <th key={heading}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={8} className="muted" style={{ textAlign: "center", padding: 32 }}>Loading assigned students…</td></tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="muted" style={{ textAlign: "center", padding: 32 }}>
                      {error ? "Assigned students could not be loaded." : students.length ? "No students match your search." : "No students have been assigned to you yet."}
                    </td>
                  </tr>
                ) : filteredStudents.map((student) => {
                  const evaluated = companyEvaluations.some((evaluation) =>
                    Number(evaluation.placement_id ?? evaluation.placement) === Number(student.id)
                  );
                  const supervisorEvaluation = supervisorEvaluations.find((evaluation) =>
                    Number(getEvaluationPlacementId(evaluation)) === Number(student.id)
                  );
                  return (
                    <tr key={student.id}>
                      <td><b>{student.student}</b></td>
                      <td>{student.studentId || "—"}</td>
                      <td>{student.program}</td>
                      <td>{student.company}</td>
                      <td>{student.status}</td>
                      <td>{[student.start, student.end].filter(Boolean).join(" - ") || "—"}</td>
                      <td>
                        <button
                          className="action"
                          type="button"
                          disabled={evaluated}
                          onClick={() => openCompanyEvaluation(student)}
                        >
                          {evaluated ? "Submitted" : "Enter Evaluation"}
                        </button>
                      </td>
                      <td>
                        <div className="muted">
                          {supervisorEvaluation
                            ? `Submitted: ${getSupervisorScore(supervisorEvaluation) ?? "—"}`
                            : "Not submitted"}
                        </div>
                        <button
                          className="action"
                          type="button"
                          disabled={Boolean(supervisorEvaluation)}
                          onClick={() => openSupervisorEvaluation(student)}
                        >
                          {supervisorEvaluation ? "Submitted" : "Enter Marks"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {evaluationModal && (
        <Modal
          title={`Company Evaluation - ${evaluationModal.student}`}
          onClose={() => !savingEvaluation && setEvaluationModal(null)}
          footer={
            <>
              <button
                className="btn secondary"
                type="button"
                disabled={savingEvaluation}
                onClick={() => setEvaluationModal(null)}
              >
                Cancel
              </button>
              <button
                className="btn"
                type="button"
                disabled={savingEvaluation}
                onClick={submitCompanyEvaluation}
              >
                {savingEvaluation ? "Submitting…" : "Submit Evaluation"}
              </button>
            </>
          }
        >
          <div className="details">
            <div className="detail">
              <span className="detail-label">Company</span>
              <b>{evaluationModal.company}</b>
            </div>
            <div className="detail">
              <span className="detail-label">Student ID</span>
              <b>{evaluationModal.studentId || "—"}</b>
            </div>
          </div>
          {COMPANY_CRITERIA.map(({ field, label }) => (
            <div className="formgroup" key={field}>
              <label htmlFor={`company-evaluation-${field}`}>{label} (0-10)</label>
              <input
                id={`company-evaluation-${field}`}
                type="number"
                min="0"
                max="10"
                step="1"
                value={evaluationForm[field]}
                onChange={(event) => setEvaluationForm((form) => ({
                  ...form,
                  [field]: event.target.value,
                }))}
              />
            </div>
          ))}
          <div className="formgroup">
            <label htmlFor="company-evaluation-remarks">Remarks</label>
            <textarea
              id="company-evaluation-remarks"
              value={evaluationForm.remarks}
              onChange={(event) => setEvaluationForm((form) => ({
                ...form,
                remarks: event.target.value,
              }))}
              placeholder="Enter the employer's comments or evaluation notes."
            />
          </div>
        </Modal>
      )}

      {supervisorEvaluationModal && (
        <Modal
          title={`Supervisor Evaluation - ${supervisorEvaluationModal.student}`}
          onClose={() => !savingSupervisorEvaluation && setSupervisorEvaluationModal(null)}
          footer={
            <>
              <button
                className="btn secondary"
                type="button"
                disabled={savingSupervisorEvaluation}
                onClick={() => setSupervisorEvaluationModal(null)}
              >
                Cancel
              </button>
              <button
                className="btn"
                type="button"
                disabled={savingSupervisorEvaluation}
                onClick={submitSupervisorEvaluation}
              >
                {savingSupervisorEvaluation ? "Submitting…" : "Submit Marks"}
              </button>
            </>
          }
        >
          <div className="details">
            <div className="detail">
              <span className="detail-label">Student</span>
              <b>{supervisorEvaluationModal.student}</b>
            </div>
            <div className="detail">
              <span className="detail-label">Company</span>
              <b>{supervisorEvaluationModal.company}</b>
            </div>
          </div>
          <div className="formgroup">
            <label htmlFor="supervisor-evaluation-score">Supervisor Marks</label>
            <input
              id="supervisor-evaluation-score"
              type="number"
              min="0"
              step="0.01"
              value={supervisorEvaluationForm.supervisor_score}
              onChange={(event) => setSupervisorEvaluationForm((form) => ({
                ...form,
                supervisor_score: event.target.value,
              }))}
            />
          </div>
          <div className="formgroup">
            <label htmlFor="supervisor-evaluation-remarks">Remarks</label>
            <textarea
              id="supervisor-evaluation-remarks"
              value={supervisorEvaluationForm.remarks}
              onChange={(event) => setSupervisorEvaluationForm((form) => ({
                ...form,
                remarks: event.target.value,
              }))}
              placeholder="Add evaluation notes."
            />
          </div>
        </Modal>
      )}

      <div className={`toast ${toastShow ? "show" : ""}`}>{toastMsg}</div>
    </div>
  );
}