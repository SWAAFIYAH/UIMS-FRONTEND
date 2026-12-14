import { useState, useEffect, useRef, Children, Fragment } from "react";
import client from "../api/client";

const css = `
:root{
  --p:#0f25a2;
  --p-hover:#0b1d82;
  --nav:#ffffff;
  --bg:#eef5fc;
  --sheet:#f8fbff;
  --card:#ffffff;
  --text:#0f172a;
  --muted:#64748b;
  --border:#e2e8f0;
  --green:#16a34a;
  --red:#dc2626;
  --orange:#d97706;
  --footer:#0f25a2;
}

.ouk.dark{
  --bg:#0f172a;
  --sheet:#111827;
  --card:#1e293b;
  --nav:#111827;
  --text:#e5e7eb;
  --muted:#94a3b8;
  --border:#334155;
}

.ouk *{
  box-sizing:border-box;
}

.ouk{
  font-family:"Segoe UI",system-ui,-apple-system,Arial,sans-serif;
  background:var(--bg);
  color:var(--text);
  min-height:100vh;
}

.ouk button,.ouk input,.ouk select,.ouk textarea{
  font:inherit;
  color:inherit;
}

.ouk button{
  cursor:pointer;
}

.sidebar{
  position:fixed;
  inset:0 auto 0 0;
  width:270px;
  background:var(--nav);
  color:var(--text);
  padding:24px 16px;
  z-index:10;
  border-right:1px solid var(--border);
  overflow-y:auto;
}

.logo{
  display:flex;
  gap:12px;
  align-items:center;
  padding:4px 8px 20px;
  border-bottom:1px solid var(--border);
}

.logoicon{
  width:42px;
  height:42px;
  background:#eff6ff;
  color:var(--p);
  border-radius:10px;
  display:grid;
  place-items:center;
  font-weight:700;
  flex-shrink:0;
}

.logo h3{
  margin:0;
  font-size:16px;
  font-weight:700;
  color:var(--p);
  line-height:1.25;
}

.logo small{
  display:block;
  color:var(--muted);
  font-size:12px;
  margin-top:2px;
}

.mt{
  color:var(--muted);
  font-size:11px;
  font-weight:600;
  letter-spacing:0.06em;
  text-transform:uppercase;
  margin:22px 12px 8px;
}

.nav{
  display:flex;
  align-items:center;
  justify-content:space-between;
  width:100%;
  border:0;
  background:transparent;
  color:var(--muted)!important;
  text-align:left;
  text-decoration:none;
  padding:11px 14px;
  border-radius:10px;
  margin:4px 0;
  font-size:14px;
  font-weight:500;
  transition:background .15s ease,color .15s ease;
}

.nav:hover,.nav.active{
  background:#eff6ff;
  color:var(--p)!important;
  font-weight:600;
}

.badge{
  background:var(--red);
  color:#fff;
  padding:2px 8px;
  border-radius:999px;
  font-size:11px;
  font-weight:600;
}

.main{
  margin-left:270px;
  min-height:100vh;
  padding:20px 24px 28px;
}

.top{
  height:68px;
  background:var(--card);
  border:1px solid var(--border);
  border-radius:14px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:0 20px;
  margin-bottom:20px;
  position:sticky;
  top:16px;
  z-index:5;
  box-shadow:0 4px 16px rgba(15,37,162,.05);
}

.search{
  background:var(--sheet);
  border:1px solid var(--border);
  padding:9px 14px;
  border-radius:10px;
  width:320px;
  max-width:100%;
  display:flex;
  align-items:center;
  gap:8px;
}

.search input{
  border:0;
  background:none;
  outline:0;
  width:100%;
  font-size:14px;
}

.actions{
  display:flex;
  align-items:center;
  gap:10px;
}

.icon{
  border:1px solid var(--border);
  background:var(--card);
  border-radius:10px;
  padding:8px 10px;
  display:inline-flex;
  align-items:center;
  justify-content:center;
}

.icon:hover{
  background:#eff6ff;
  border-color:#bfdbfe;
}

.avatar{
  width:38px;
  height:38px;
  border-radius:50%;
  background:#dbeafe;
  color:var(--p);
  display:grid;
  place-items:center;
  font-weight:700;
  font-size:13px;
  flex-shrink:0;
}

.profile{
  display:flex;
  gap:10px;
  align-items:center;
}

.content{
  background:var(--card);
  border:1px solid var(--border);
  border-radius:18px;
  padding:18px 20px;
  box-shadow:0 16px 36px -8px rgba(37, 99, 235, 0.22), 0 6px 16px -4px rgba(37, 99, 235, 0.12);
}

.content::after{
  content:"© 2026 University Internship Management System (UIMS). All rights reserved.\A Support    Privacy Policy";
  position:static;
  display:block;
  width:100%;
  max-width:100%;
  box-sizing:border-box;
  margin:24px 0 0;
  padding:18px 22px;
  border-radius:12px;
  background:var(--footer);
  color:#fff;
  font-size:13px;
  font-weight:500;
  line-height:1.7;
  white-space:pre-line;

}

.header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  flex-wrap:wrap;
  gap:14px;
  margin-bottom:22px;
}

.ouk .content > section > .header{
  display:flex;
}

.ouk .header h1{
  margin:2px 0 4px;
  color:var(--p)!important;
  font-size:26px;
  font-weight:700;
  line-height:1.25;
}

.muted{
  color:var(--muted);
  font-size:13px;
}

.btn{
  border:0;
  border-radius:10px;
  padding:10px 16px;
  background:var(--p);
  color:#fff!important;
  font-weight:600;
  font-size:14px;
  transition:background .15s ease;
}

.btn:hover{
  background:var(--p-hover);
}

.btn.secondary{
  background:var(--card);
  color:var(--text)!important;
  border:1px solid var(--border);
}

.btn.secondary:hover{
  background:#f8fafc;
}

.btn.success{
  background:var(--green);
}

.btn.danger{
  background:var(--red);
}

.stats{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:16px;
  margin-bottom:24px;
}

.stat,.card{
  background:var(--card);
  border:1px solid var(--border);
  border-radius:14px;
  box-shadow:0 6px 20px rgba(15,37,162,.06);
}

.stat{
  padding:18px 20px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  min-height:112px;
}

.stat span{
  color:var(--muted);
  font-size:13px;
}

.stat h2{
  margin:6px 0 4px;
  color:var(--text);
  font-size:24px;
  font-weight:700;
  line-height:1.2;
}

.staticon{
  width:46px;
  height:46px;
  border-radius:12px;
  background:#eff6ff;
  color:var(--p);
  display:grid;
  place-items:center;
  flex-shrink:0;
}

.card{
  margin-bottom:24px;
  border-radius:16px;
  overflow:hidden;
}

.cardhead{
  padding:18px 22px;
  border-bottom:1px solid var(--border);
  display:flex;
  justify-content:space-between;
  align-items:center;
  flex-wrap:wrap;
  gap:14px;
}

.cardhead h3{
  margin:0 0 4px;
  font-size:17px;
  font-weight:700;
  color:var(--p);
}

.tablewrap{
  overflow-x:auto;
}

table{
  width:100%;
  border-collapse:collapse;
  min-width:760px;
}

th{
  background:#f8fbff;
  color:var(--muted);
  font-size:11px;
  font-weight:600;
  letter-spacing:0.04em;
  text-align:left;
  padding:12px 14px;
  text-transform:uppercase;
}

td{
  padding:14px;
  border-top:1px solid var(--border);
  font-size:13px;
  vertical-align:middle;
}

.student{
  display:flex;
  gap:10px;
  align-items:center;
}

.sa{
  width:36px;
  height:36px;
  border-radius:50%;
  background:#eff6ff;
  color:var(--p);
  display:grid;
  place-items:center;
  font-weight:700;
  font-size:12px;
  flex-shrink:0;
}

.status{
  padding:5px 10px;
  border-radius:999px;
  font-size:11px;
  font-weight:600;
  text-transform:capitalize;
  display:inline-block;
}

.s-pending{
  background:#fff4db;
  color:#a16207;
}

.s-active{
  background:#e7f8ed;
  color:#15803d;
}

.s-rejected{
  background:#feecec;
  color:#b91c1c;
}

.s-completed{
  background:#eff6ff;
  color:#1d4ed8;
}

.action{
  border:1px solid var(--border);
  background:var(--card);
  padding:7px 12px;
  border-radius:8px;
  font-size:13px;
  font-weight:500;
}

.action:hover{
  background:#eff6ff;
  border-color:#bfdbfe;
  color:var(--p);
}

.lower{
  display:grid;
  grid-template-columns:1.3fr 1fr;
  gap:20px;
}

.settings-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:18px;
}

.settings-card{
  padding:20px;
}

.settings-card h2{
  margin:0 0 6px;
  font-size:18px;
  color:var(--p);
}

.settings-card > .muted{
  margin-bottom:18px;
}

.settings-field{
  padding:13px 0;
  border-top:1px solid var(--border);
}

.settings-field strong{
  display:block;
  margin-top:5px;
  overflow-wrap:anywhere;
}

.settings-control{
  display:block;
  width:100%;
  max-width:360px;
  min-height:42px;
  margin-top:8px;
  padding:9px 12px;
  border:1px solid var(--border);
  border-radius:10px;
  background:var(--card);
}

.row{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  padding:14px 22px;
  border-bottom:1px solid var(--border);
}

.row:last-child{
  border-bottom:0;
}

.tabs{
  display:flex;
  gap:8px;
  overflow-x:auto;
}

.tab{
  padding:8px 14px;
  border:1px solid var(--border);
  background:var(--card);
  border-radius:8px;
  white-space:nowrap;
  font-size:13px;
  font-weight:500;
}

.tab.active{
  background:var(--p);
  color:#fff;
  border-color:var(--p);
}

.modalbg{
  position:fixed;
  inset:0;
  background:rgba(15,23,42,.55);
  display:flex;
  align-items:center;
  justify-content:center;
  padding:20px;
  z-index:20;
}

.modal{
  background:var(--card);
  width:100%;
  max-width:650px;
  border-radius:16px;
  max-height:90vh;
  overflow:auto;
  box-shadow:0 20px 50px rgba(15,23,42,.2);
}

.modalhead{
  padding:18px 22px;
  border-bottom:1px solid var(--border);
  display:flex;
  justify-content:space-between;
  align-items:center;
}

.modalhead h3{
  margin:0;
  font-size:18px;
}

.modalbody{
  padding:20px 22px;
}

.evaluation-detail-group{
  margin:0 0 16px;
  padding:14px;
  border:1px solid var(--border);
  border-radius:10px;
}

.evaluation-detail-group h4{
  margin:0 0 10px;
}

.evaluation-detail-list{
  display:grid;
  grid-template-columns:minmax(140px,1fr) 2fr;
  gap:8px 14px;
  margin:0;
}

.evaluation-detail-list dt{
  color:var(--muted);
}

.evaluation-detail-list dd{
  margin:0;
  overflow-wrap:anywhere;
}

.evaluation-detail-list ul{
  grid-column:1 / -1;
  margin:0;
  padding-left:20px;
}

.modalfoot{
  padding:16px 22px;
  border-top:1px solid var(--border);
  display:flex;
  justify-content:flex-end;
  gap:10px;
}

.close{
  border:0;
  background:none;
  font-size:22px;
  line-height:1;
}

.details{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:12px;
}

.detail{
  background:var(--sheet);
  border:1px solid var(--border);
  padding:12px 14px;
  border-radius:10px;
}

.detail-label{
  display:block;
  color:var(--muted);
  font-size:11px;
  margin-bottom:4px;
}

.formgroup{
  margin:14px 0;
  width:100%;
  display:flex;
  flex-direction:column;
  align-items:stretch;
  gap:6px;
}

.formgroup label{
  display:block;
  font-weight:600;
  font-size:13px;
}

.formgroup input,.formgroup select,.formgroup textarea{
  display:block;
  align-self:stretch;
  width:100%;
  min-width:0;
  min-height:42px;
  padding:10px 12px;
  border:1px solid var(--border);
  border-radius:10px;
  background:var(--card);
}

.formgroup small{
  display:block;
  line-height:1.4;
}

.formgroup textarea{
  min-height:100px;
}

.toast{
  position:fixed;
  right:22px;
  bottom:22px;
  background:#172033;
  color:#fff;
  padding:13px 18px;
  border-radius:10px;
  opacity:0;
  transform:translateY(80px);
  transition:.25s ease;
  z-index:30;
}

.toast.show{
  opacity:1;
  transform:none;
}

.sr-only{
  position:absolute;
  width:1px;
  height:1px;
  margin:-1px;
  overflow:hidden;
  clip:rect(0,0,0,0);
  white-space:nowrap;
}

.menu{
  display:none;
}

@media(max-width:1100px){
  .stats{grid-template-columns:repeat(2,minmax(0,1fr));}
  .lower{grid-template-columns:1fr;}
}

@media(max-width:900px){
  .settings-grid{grid-template-columns:1fr;}
}

@media(max-width:850px){
  .sidebar{transform:translateX(-100%);transition:.2s ease;}
  .sidebar.open{transform:none;}
  .main{margin-left:0;padding:14px;}
  .menu{display:inline-flex;align-items:center;justify-content:center;border:0;background:none;font-size:22px;}
  .top{padding:0 14px;}
  .search{width:200px;}
  .content{padding:18px;border-radius:16px;}
}

@media(max-width:600px){
  .stats{grid-template-columns:1fr;}
  .search{display:none;}
  .header{flex-direction:column;align-items:flex-start;gap:12px;}
  .details{grid-template-columns:1fr;}
  .profile span{display:none;}
}
`;

const getResults = (data, resource) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  throw new Error(`Unexpected ${resource} response: expected a results array.`);
};
const getEvaluationResults = (data, resource) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (data && typeof data === "object" && !Array.isArray(data)) return [data];
  throw new Error(`Unexpected ${resource} response: expected an evaluation object or array.`);
};
const mapPlacement = (placement) => ({
  id: placement.id,
  studentId: placement.student_id,
  status: placement.status,
  student: placement.student_name || placement.student_email || placement.student_id || "Student",
  reg: placement.student_id || placement.student_email || "",
  company: placement.company_name || "",
  role: placement.role_description || "",
  supervisor: placement.supervisor_name || "",
  supervisorId: placement.supervisor ?? null,
  dates: [placement.internship_start, placement.internship_end].filter(Boolean).join(" - "),
  submitted: placement.created_at ? new Date(placement.created_at).toLocaleDateString() : "",
});
const mapLogbook = (entry) => ({
  id: entry.id ?? `${entry.placement ?? "placement"}-${entry.week_number ?? entry.week ?? "week"}`,
  student: entry.student_name || entry.student || "—",
  week: entry.week_number ?? entry.week ?? entry.weeks_submitted ?? "—",
  submitted: entry.submission_date || entry.submitted_at || entry.submitted || "—",
  supervisor: entry.supervisor_name || entry.supervisor || "—",
  status: entry.status || entry.logbook_status || "—",
});
const getEvaluationPlacementId = (evaluation) => {
  const placement = evaluation?.placement;
  const rawId = evaluation?.placement_id
    ?? (typeof placement === "object" ? placement?.id : placement)
    ?? evaluation?.id;
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
};
const getEvaluationScore = (evaluation, fields) =>
  fields.map((field) => evaluation?.[field]).find((score) => score !== null && score !== undefined && score !== "");
const displayEvaluationValue = (value) => {
  if (value == null || value === "") return "—";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    const values = value.map(displayEvaluationValue).filter((item) => item !== "—");
    return values.length ? values.join(", ") : "—";
  }
  if (typeof value === "object") {
    const label = value.full_name
      ?? value.name
      ?? value.student_name
      ?? value.company_name
      ?? value.supervisor_name
      ?? value.email
      ?? value.student_id
      ?? value.score
      ?? value.points
      ?? value.value
      ?? value.id;
    return label == null ? "—" : displayEvaluationValue(label);
  }
  return String(value);
};
const safeEvaluationValue = (value) =>
  value && typeof value === "object" ? displayEvaluationValue(value) : value;
const LETTER_GRADE_PATTERN = /^[A-F][+-]?$/i;
const getLetterGrade = (evaluation, finalScore) => {
  const finalGrade = evaluation?.final_grade;
  const candidates = [
    evaluation?.letter_grade,
    typeof finalGrade === "object" ? finalGrade?.letter_grade : finalGrade,
    evaluation?.grade,
  ];
  const validLetter = candidates
    .map((value) => (typeof value === "string" ? value.trim().toUpperCase() : ""))
    .find((value) => LETTER_GRADE_PATTERN.test(value));
  if (validLetter) return validLetter;

  const score = Number(finalScore);
  if (!Number.isFinite(score)) return undefined;
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  if (score >= 40) return "D";
  return "F";
};
const mapEvaluation = (evaluation) => {
  const placementId = getEvaluationPlacementId(evaluation);
  const companyEvaluation = evaluation.company_evaluation ?? evaluation.company_assessment;
  const supervisorEvaluation = evaluation.supervisor_evaluation ?? evaluation.supervisor_assessment;
  const finalGrade = evaluation.final_grade;
  const weightedPoints = evaluation.weighted_points ?? evaluation.weighted_scores;
  const companyScore = getEvaluationScore(companyEvaluation, ["company_score", "company_marks"])
    ?? getEvaluationScore(evaluation, ["company_score", "company_marks"])
    ?? getEvaluationScore(companyEvaluation, ["total_score", "overall_score", "score", "marks"])
    ?? getEvaluationScore(weightedPoints, ["company_score", "company_points", "company"])
    ?? getEvaluationScore(evaluation, [
      "company_weighted_points",
      "weighted_company_points",
      "company_points",
      "company_weighted_score",
      "weighted_company_score",
    ])
    ?? getEvaluationScore(companyEvaluation, [
      "company_weighted_points",
      "weighted_company_points",
      "company_points",
      "company_weighted_score",
      "weighted_company_score",
      "total_score",
      "overall_score",
    ]);
  const supervisorScore = getEvaluationScore(supervisorEvaluation, [
    "raw_score",
    "supervisor_marks",
    "supervisor_score",
    "score",
    "marks",
    "evaluation_score",
    "total_score",
  ])
    ?? getEvaluationScore(evaluation, [
      "raw_score",
      "supervisor_marks",
      "supervisor_score",
      "score",
      "marks",
      "evaluation_score",
      "total_score",
    ])
    ?? getEvaluationScore(weightedPoints, ["supervisor_score", "supervisor_points", "supervisor"])
    ?? getEvaluationScore(evaluation, [
      "supervisor_weighted_points",
      "weighted_supervisor_points",
      "supervisor_points",
      "supervisor_weighted_score",
      "weighted_supervisor_score",
    ])
    ?? getEvaluationScore(supervisorEvaluation, [
      "supervisor_weighted_points",
      "weighted_supervisor_points",
      "supervisor_points",
      "supervisor_weighted_score",
      "weighted_supervisor_score",
      "points",
      "value",
    ]);
  const finalisedAt = evaluation.finalised_at
    ?? evaluation.finalized_at
    ?? (typeof finalGrade === "object" ? finalGrade?.finalised_at ?? finalGrade?.finalized_at : undefined);
  const finalScore = safeEvaluationValue(
    evaluation.final_score
    ?? evaluation.final_weighted_score
    ?? (typeof finalGrade === "object" ? finalGrade?.final_score : undefined)
  );
  return {
    ...evaluation,
    id: evaluation.id ?? placementId ?? `${evaluation.student_id ?? evaluation.student_name ?? "evaluation"}-${evaluation.company ?? evaluation.company_name ?? ""}`,
    placement_id: placementId,
    placementId,
    student: displayEvaluationValue(evaluation.student_name || evaluation.student),
    company: displayEvaluationValue(evaluation.company_name || evaluation.company),
    supervisor: displayEvaluationValue(evaluation.supervisor_name || evaluation.supervisor),
    company_score: safeEvaluationValue(companyScore),
    supervisor_score: safeEvaluationValue(supervisorScore),
    final_score: finalScore,
    letter_grade: getLetterGrade(evaluation, finalScore),
    finalised_at: finalisedAt,
    status: displayEvaluationValue(evaluation.status || evaluation.evaluation_status || evaluation.overall_status || "Unknown"),
    submitted: displayEvaluationValue(evaluation.submitted_at || evaluation.submission_date || evaluation.created_at),
    readyToFinalise: evaluation.ready_to_finalise === true
      || (companyScore != null && supervisorScore != null && !finalisedAt),
  };
};
const mergeEvaluationRows = (reviewRows, companyRows, supervisorRows, detailRows) => {
  const evaluations = new Map();
  const addRows = (rows, preferCompanyScore = false, preferSupervisorScore = false) => {
    rows.forEach((row) => {
      const evaluation = mapEvaluation(row);
      if (!evaluation.placementId) {
        throw new Error("An evaluation response is missing its placement ID.");
      }

      const existing = evaluations.get(evaluation.placementId) || {};
      const merged = {
        ...evaluation,
        ...existing,
        id: existing.id ?? evaluation.id,
        placement_id: evaluation.placementId,
        placementId: evaluation.placementId,
        student_id: existing.student_id ?? evaluation.student_id,
        student_name: existing.student_name ?? evaluation.student_name,
        student: existing.student && existing.student !== "—" ? existing.student : evaluation.student,
        company: existing.company && existing.company !== "—" ? existing.company : evaluation.company,
        supervisor: existing.supervisor && existing.supervisor !== "—" ? existing.supervisor : evaluation.supervisor,
        company_score: existing.company_score ?? evaluation.company_score,
        supervisor_score: existing.supervisor_score ?? evaluation.supervisor_score,
        final_score: existing.final_score ?? evaluation.final_score,
        letter_grade: existing.letter_grade ?? evaluation.letter_grade,
        finalised_at: existing.finalised_at ?? evaluation.finalised_at,
        status: existing.status && existing.status !== "Unknown" ? existing.status : evaluation.status,
        submitted: existing.submitted && existing.submitted !== "—" ? existing.submitted : evaluation.submitted,
      };
      if (preferCompanyScore && evaluation.company_score != null) {
        merged.company_score = evaluation.company_score;
      }
      if (preferSupervisorScore && evaluation.supervisor_score != null) {
        merged.supervisor_score = evaluation.supervisor_score;
      }
      merged.readyToFinalise = !merged.finalised_at
        && (existing.readyToFinalise || (merged.company_score != null && merged.supervisor_score != null));
      merged.letter_grade = getLetterGrade(merged, merged.final_score);
      evaluations.set(evaluation.placementId, merged);
    });
  };

  addRows(detailRows);
  addRows(reviewRows);
  addRows(companyRows, true);
  addRows(supervisorRows, false, true);
  return [...evaluations.values()];
};
const getSupervisorId = (supervisor) => {
  const rawId = supervisor.id ?? supervisor.supervisor_id ?? supervisor.user_id ?? supervisor.pk;
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
};
const mapAssignmentSupervisor = (supervisor) => ({
  id: getSupervisorId(supervisor),
  name: supervisor.name
    || supervisor.full_name
    || supervisor.supervisor_name
    || [supervisor.first_name, supervisor.last_name].filter(Boolean).join(" ")
    || supervisor.email
    || supervisor.supervisor_email
    || "Supervisor",
  email: supervisor.email || supervisor.supervisor_email || "",
});
const getServerErrorMessage = (data) => {
  if (typeof data === "string") return data.trim();
  if (!data || typeof data !== "object") return "";
  const message = data.detail ?? data.error ?? data.message;
  if (typeof message === "string" && message.trim()) return message.trim();

  return Object.entries(data)
    .map(([field, messages]) => {
      const details = Array.isArray(messages) ? messages.join(" ") : String(messages);
      return details ? `${field}: ${details}` : "";
    })
    .filter(Boolean)
    .join(" ");
};
const getApiErrorMessage = (error, action = "complete this request") => {
  const status = error.response?.status;
  const serverMessage = getServerErrorMessage(error.response?.data);

  if (error.message?.startsWith("Unexpected ")) {
    return "The server returned information we couldn't display. Please try again later.";
  }
  if (serverMessage) return serverMessage;
  if (status === 401) return "Your session may have expired. Please sign in again.";
  if (status === 403) return "The server rejected the request (HTTP 403).";
  if (action === "assign the supervisor" && (status === 400 || status === 404)) {
    return "We couldn't assign that supervisor. Check the supervisor ID and make sure the account is active.";
  }
  if (status === 400) return "Some information is missing or invalid. Please check the details and try again.";
  if (status === 404) return "We couldn't find the requested record. Refresh the dashboard and try again.";
  if (status >= 500) return "The service is temporarily unavailable. Please try again in a moment.";
  if (!status && error.isAxiosError) return "We couldn't connect to the service. Check your connection and try again.";
  return `We couldn't ${action}. Please try again.`;
};

const evaluationDetailLabel = (key) =>
  key.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

function EvaluationDetailValue({ value }) {
  if (value == null || value === "") return <span className="muted">—</span>;
  if (Array.isArray(value)) {
    if (!value.length) return <span className="muted">—</span>;
    return (
      <ul>
        {value.map((item, index) => (
          <li key={item?.id ?? index}><EvaluationDetailValue value={item} /></li>
        ))}
      </ul>
    );
  }
  if (typeof value === "object") {
    return (
      <dl className="evaluation-detail-list">
        {Object.entries(value).map(([key, item]) => (
          <Fragment key={key}>
            <dt>{evaluationDetailLabel(key)}</dt>
            <dd><EvaluationDetailValue value={item} /></dd>
          </Fragment>
        ))}
      </dl>
    );
  }
  return String(value);
}

const statusClass = (status) =>
  ["completed", "complete", "finalised", "finalized", "reviewed"].includes(String(status).toLowerCase())
    ? "completed"
    : String(status).toLowerCase() === "rejected" || String(status).toLowerCase() === "overdue"
      ? "rejected"
      : "pending";
const initials = (name) => String(name ?? "").trim().split(/\s+/).map((part) => part[0] || "").join("").slice(0, 2);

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
            <tr><td colSpan={heads.length} className="muted" style={{ textAlign: "center", padding: 32 }}>No records yet.</td></tr>
          ) : children}
        </tbody>
      </table>
    </div>
  );
}

const Status = ({ cls, children }) => <span className={`status s-${cls}`}>{children}</span>;

const COORDINATOR_PAGE_OPTIONS = [
  ["dashboard", "Dashboard"],
  ["placements", "Placements"],
  ["supervisors", "Supervisors"],
  ["logbooks", "Logbooks"],
  ["evaluations", "Evaluations"],
  ["grades", "Grades"],
  ["reports", "Reports"],
];
const COORDINATOR_THEME_KEY = "uimsCoordinatorTheme";
const COORDINATOR_DEFAULT_PAGE_KEY = "uimsCoordinatorDefaultPage";
const COORDINATOR_REFRESH_INTERVAL_KEY = "uimsCoordinatorRefreshInterval";
const getSavedDefaultPage = () => {
  const savedPage = localStorage.getItem(COORDINATOR_DEFAULT_PAGE_KEY);
  return COORDINATOR_PAGE_OPTIONS.some(([value]) => value === savedPage) ? savedPage : "dashboard";
};
const getInitialCoordinatorPage = (initialPage) =>
  initialPage === "dashboard" ? getSavedDefaultPage() : initialPage;
const getSavedRefreshInterval = () => {
  const savedInterval = localStorage.getItem(COORDINATOR_REFRESH_INTERVAL_KEY);
  const interval = savedInterval == null ? 30 : Number(savedInterval);
  return [0, 15, 30, 60].includes(interval) ? interval : 30;
};

export default function OukDashboard({
  initialPage = "dashboard",
  initialPlacements = [],
  initialSupervisors = [],
  initialLogbooks = [],
  initialEvaluations = [],
  initialGrades = [],
}) {
  const initialSupervisorsRef = useRef(initialSupervisors);
  const refreshDataRef = useRef(null);
  const [page, setPage] = useState(() => getInitialCoordinatorPage(initialPage));
  const [placements, setPlacements] = useState(initialPlacements);
  const [reportAnalytics, setReportAnalytics] = useState(null);
  const [departmentalReport, setDepartmentalReport] = useState(null);
  const [placementReport, setPlacementReport] = useState(null);
  const [performanceReport, setPerformanceReport] = useState(null);
  const [reportView, setReportView] = useState("overview");
  const [apiErrors, setApiErrors] = useState({});
  const [sessionExpired, setSessionExpired] = useState(false);
  const [apiLoading, setApiLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastChecked, setLastChecked] = useState(null);
  const [user, setUser] = useState({});
  const [supervisors, setSupervisors] = useState(initialSupervisors);
  const [assignmentSupervisors, setAssignmentSupervisors] = useState([]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(() => localStorage.getItem(COORDINATOR_THEME_KEY) === "dark");
  const [defaultPage, setDefaultPage] = useState(getSavedDefaultPage);
  const [refreshIntervalSeconds, setRefreshIntervalSeconds] = useState(getSavedRefreshInterval);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const [modal, setModal] = useState(null); // "placement" | "reject" | "supervisor"
  const [currentId, setCurrentId] = useState(null);
  const [evaluationDetailTarget, setEvaluationDetailTarget] = useState(null);
  const [evaluationDetail, setEvaluationDetail] = useState(null);
  const [evaluationDetailLoading, setEvaluationDetailLoading] = useState(false);
  const [evaluationDetailError, setEvaluationDetailError] = useState("");
  const [assignSup, setAssignSup] = useState("");
  const [reason, setReason] = useState("");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });
  const [grades, setGrades] = useState(initialGrades);
  const [logs, setLogs] = useState(initialLogbooks);
  const [evals, setEvals] = useState(initialEvaluations);
  const [selectedLogbook, setSelectedLogbook] = useState(null);
  const [logbookDetails, setLogbookDetails] = useState(null);
  const [logbookDetailsError, setLogbookDetailsError] = useState("");
  const [loadingLogbookDetails, setLoadingLogbookDetails] = useState(false);
  const timer = useRef();
  const sessionExpiredRef = useRef(false);
  const evaluationDetailRequestRef = useRef(0);

  useEffect(() => {
    if (!evals.length) return;
    setGrades((current) => {
      const reviewGrades = evals
        .filter((evaluation) => evaluation.readyToFinalise || evaluation.company_score != null || evaluation.supervisor_score != null)
        .map((evaluation) => ({
          placement_id: evaluation.placementId,
          student_id: evaluation.student_id,
          student_name: evaluation.student,
          company: evaluation.company,
          supervisor: evaluation.supervisor,
          company_score: evaluation.company_score,
          supervisor_score: evaluation.supervisor_score,
          final_score: evaluation.final_score,
          letter_grade: evaluation.letter_grade,
          finalised_at: evaluation.finalised_at,
        }));
      if (!reviewGrades.length) return current;

      const updatedGrades = reviewGrades.map((grade) => {
        const existing = current.find((item) =>
          Number(item.placement_id) === Number(grade.placement_id)
          || (item.student_id === grade.student_id
            && String(item.company).toLowerCase() === String(grade.company).toLowerCase())
        );
        return {
          ...existing,
          ...grade,
          company_score: grade.company_score ?? existing?.company_score,
          supervisor_score: grade.supervisor_score ?? existing?.supervisor_score,
          final_score: grade.final_score ?? existing?.final_score,
          letter_grade: grade.letter_grade ?? existing?.letter_grade,
          finalised_at: grade.finalised_at ?? existing?.finalised_at,
        };
      });
      return [
        ...updatedGrades,
        ...current.filter((item) => !reviewGrades.some((grade) =>
          Number(item.placement_id) === Number(grade.placement_id)
          || (item.student_id === grade.student_id
            && String(item.company).toLowerCase() === String(grade.company).toLowerCase())
        )),
      ];
    });
  }, [evals]);

  useEffect(() => {
    let cancelled = false;
    let requestInFlight = false;
    const controller = new AbortController();
    const requestConfig = { signal: controller.signal, timeout: 30000 };
    const shouldStopForExpiredSession = (error) => {
      if (error.response?.status === 401) {
        if (!sessionExpiredRef.current) {
          sessionExpiredRef.current = true;
          if (!cancelled) setSessionExpired(true);
          controller.abort();
        }
        return true;
      }
      return sessionExpiredRef.current || controller.signal.aborted;
    };

    const loadResource = async (
      key,
      endpoint,
      update,
      map = (value) => value,
      parseResults = getResults,
    ) => {
      try {
        const { data } = await client.get(endpoint, requestConfig);
        const results = parseResults(data, key);
        if (!cancelled) {
          update(results.map(map));
          setApiErrors((errors) => ({ ...errors, [key]: "" }));
        }
        return true;
      } catch (error) {
        if (shouldStopForExpiredSession(error)) return false;
        console.error(`Could not load ${key}:`, error);
        if (!cancelled) {
          setApiErrors((errors) => ({ ...errors, [key]: getApiErrorMessage(error, `load ${key}`) }));
        }
        return false;
      }
    };

    const loadEvaluations = async () => {
      const [reviewResult, companyResult] = await Promise.allSettled([
        client.get("/evaluations/review/", requestConfig),
        client.get("/evaluations/company/", requestConfig),
      ]);
      if (reviewResult.status === "rejected") {
        const error = reviewResult.reason;
        if (shouldStopForExpiredSession(error)) return false;
        console.error("Could not load coordinator evaluations:", error);
        if (!cancelled) {
          setApiErrors((errors) => ({
            ...errors,
            evaluations: getApiErrorMessage(error, "load evaluations"),
          }));
        }
        return false;
      }

      const sourceErrors = [];
      const getOptionalRows = (result, resource) => {
        if (result.status === "rejected") {
          if (shouldStopForExpiredSession(result.reason)) return [];
          sourceErrors.push(`${resource}: ${getApiErrorMessage(result.reason, `load ${resource}`)}`);
          console.error(`Could not load ${resource}:`, result.reason);
          return [];
        }
        try {
          return getResults(result.value.data, resource);
        } catch (error) {
          sourceErrors.push(`${resource}: ${getApiErrorMessage(error, `load ${resource}`)}`);
          console.error(`Could not load ${resource}:`, error);
          return [];
        }
      };

      try {
        const reviewRows = getResults(reviewResult.value.data, "evaluations");
        const companyRows = getOptionalRows(companyResult, "company evaluations");
        const supervisorRows = [];
        const placementIds = [...new Set(
          [...reviewRows, ...companyRows, ...supervisorRows]
            .map(getEvaluationPlacementId)
            .filter((placementId) => placementId != null)
        )];
        const detailResults = await Promise.allSettled(
          placementIds.map((placementId) => client.get(`/evaluations/${placementId}/`, requestConfig))
        );
        if (cancelled || controller.signal.aborted) return false;
        const detailRows = [];
        detailResults.forEach((result, index) => {
          if (result.status === "fulfilled") {
            const data = result.value.data;
            if (!data || typeof data !== "object" || Array.isArray(data)) {
              sourceErrors.push(`placement ${placementIds[index]}: Unexpected evaluation details response.`);
              return;
            }
            detailRows.push({
              ...data,
              placement_id: placementIds[index],
            });
            return;
          }
          if (!shouldStopForExpiredSession(result.reason)) {
            const placementId = placementIds[index];
            sourceErrors.push(`placement ${placementId}: ${getApiErrorMessage(result.reason, "load evaluation details")}`);
            console.error(`Could not load evaluation details for placement ${placementId}:`, result.reason);
          }
        });
        if (cancelled || controller.signal.aborted) return false;
        const evaluations = mergeEvaluationRows(reviewRows, companyRows, supervisorRows, detailRows);
        setEvals(evaluations);
        setApiErrors((errors) => ({
          ...errors,
          evaluations: sourceErrors.join(" "),
        }));
        return true;
      } catch (error) {
        if (shouldStopForExpiredSession(error)) return false;
        console.error("Could not combine evaluation data:", error);
        if (!cancelled) {
          setApiErrors((errors) => ({
            ...errors,
            evaluations: getApiErrorMessage(error, "load evaluations"),
          }));
        }
        return false;
      }
    };

    const loadUser = async () => {
      try {
        const { data } = await client.get("/auth/me/", requestConfig);
        if (!cancelled) {
          setUser(data);
          setApiErrors((errors) => ({ ...errors, profile: "" }));
        }
        return true;
      } catch (error) {
        if (shouldStopForExpiredSession(error)) return false;
        console.error("Could not load coordinator profile:", error);
        if (!cancelled) {
          setApiErrors((errors) => ({ ...errors, profile: getApiErrorMessage(error, "load your profile") }));
        }
        return false;
      }
    };

    const loadReport = async (key, endpoint, update) => {
      try {
        const { data } = await client.get(endpoint, requestConfig);
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          throw new Error(`Unexpected ${key} response: expected an object.`);
        }
        if (key !== "analytics" && !Array.isArray(data.results)) {
          throw new Error(`Unexpected ${key} response: expected a results array.`);
        }
        if (!cancelled) {
          update(data);
          setApiErrors((errors) => ({ ...errors, [key]: "" }));
        }
      } catch (error) {
        if (shouldStopForExpiredSession(error)) return;
        console.error(`Could not load ${key}:`, error);
        if (!cancelled) {
          setApiErrors((errors) => ({ ...errors, [key]: getApiErrorMessage(error, `load ${key}`) }));
        }
      }
    };

    const refreshData = async () => {
      if (requestInFlight || cancelled || sessionExpiredRef.current) return;
      requestInFlight = true;
      setIsRefreshing(true);

      try {
        const requests = [
          loadUser(),
          loadReport("analytics", "/reports/analytics/", setReportAnalytics),
          loadReport("departmental report", "/reports/departmental/", setDepartmentalReport),
          loadReport("placement report", "/reports/placements/", setPlacementReport),
          loadReport("performance report", "/reports/performance/", setPerformanceReport),
          loadResource("supervisors", "/reports/supervisor-workload/", setSupervisors, (supervisor) => {
            const existing = initialSupervisorsRef.current.find((item) => item.email === supervisor.supervisor_email);
            return {
              id: getSupervisorId(supervisor) ?? getSupervisorId(existing || {}),
              name: supervisor.supervisor_name || supervisor.supervisor_email || "Supervisor",
              email: supervisor.supervisor_email || "",
              dept: existing?.dept || "—",
              students: supervisor.total_students ?? 0,
              active: supervisor.active_students ?? 0,
              pendingReviews: supervisor.pending_logbook_reviews ?? 0,
              visits: supervisor.visits_conducted ?? 0,
            };
          }),
          loadResource("assignment supervisors", "/internships/supervisors/", setAssignmentSupervisors, mapAssignmentSupervisor),
        ];
        if (initialPage !== "reports") {
          requests.push(
            loadResource("placements", "/internships/placements/all/", setPlacements, mapPlacement),
            loadResource("logbooks", "/logbooks/overview/", setLogs, mapLogbook),
            loadEvaluations(),
          );
        }
        await Promise.all(requests);
      } finally {
        requestInFlight = false;
        if (!cancelled) {
          setLastChecked(new Date());
          setApiLoading(false);
          setIsRefreshing(false);
        }
      }
    };

    refreshDataRef.current = refreshData;
    refreshData();
    const intervalId = refreshIntervalSeconds > 0
      ? window.setInterval(refreshData, refreshIntervalSeconds * 1000)
      : null;

    return () => {
      cancelled = true;
      controller.abort();
      if (intervalId !== null) window.clearInterval(intervalId);
      refreshDataRef.current = null;
    };
  }, [initialPage, refreshIntervalSeconds]);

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
  const go = (p) => { setPage(p); setMenuOpen(false); window.scrollTo(0, 0); };
  const updateTheme = (isDark) => {
    setDark(isDark);
    localStorage.setItem(COORDINATOR_THEME_KEY, isDark ? "dark" : "light");
  };
  const updateDefaultPage = (nextPage) => {
    setDefaultPage(nextPage);
    localStorage.setItem(COORDINATOR_DEFAULT_PAGE_KEY, nextPage);
    toast("Default dashboard page saved in this browser.");
  };
  const updateRefreshInterval = (seconds) => {
    setRefreshIntervalSeconds(seconds);
    localStorage.setItem(COORDINATOR_REFRESH_INTERVAL_KEY, String(seconds));
    toast("Refresh preference saved in this browser.");
  };
  const resetPreferences = () => {
    updateTheme(false);
    setDefaultPage("dashboard");
    localStorage.setItem(COORDINATOR_DEFAULT_PAGE_KEY, "dashboard");
    setRefreshIntervalSeconds(30);
    localStorage.setItem(COORDINATOR_REFRESH_INTERVAL_KEY, "30");
    toast("Settings restored to defaults.");
  };
  const match = (...vals) => vals.filter((v) => v != null).join(" ").toLowerCase().includes(query.toLowerCase());
  const openLogbook = async (entry) => {
    setSelectedLogbook(entry);
    setLogbookDetails(null);
    setLogbookDetailsError("");
    setModal("logbook");

    const entryId = Number(entry.id);
    if (!Number.isInteger(entryId) || entryId <= 0) {
      setLogbookDetailsError("The logbook summary does not include an entry ID, so its content cannot be opened.");
      return;
    }

    setLoadingLogbookDetails(true);
    try {
      const { data } = await client.get(`/logbooks/${entryId}/`);
      setLogbookDetails(data);
    } catch (error) {
      console.error("Could not load logbook entry:", error);
      setLogbookDetailsError(getApiErrorMessage(error, "load the logbook"));
    } finally {
      setLoadingLogbookDetails(false);
    }
  };

  const pendingList = placements.filter((x) => x.status === "pending");
  const stats = {
    pending: pendingList.length,
    active: placements.filter((x) => x.status === "active").length,
    rejected: placements.filter((x) => x.status === "rejected").length,
    unassigned: placements.filter((x) => !x.supervisorId && !x.supervisor && ["pending", "active"].includes(x.status)).length,
  };
  const logStats = {
    submitted: logs.filter((l) => String(l.status).toLowerCase() === "submitted").length,
    reviewed: logs.filter((l) => String(l.status).toLowerCase() === "reviewed").length,
    draft: logs.filter((l) => String(l.status).toLowerCase() === "draft").length,
  };
  const current = placements.find((x) => x.id === currentId);

  const openPlacement = (p) => { setCurrentId(p.id); setAssignSup(p.supervisorId ? String(p.supervisorId) : ""); setModal("placement"); };
  const approve = async () => {
    if (!current) return;
    const supervisorId = assignSup.trim() ? Number(assignSup) : null;
    if (supervisorId !== null && (!Number.isInteger(supervisorId) || supervisorId < 1)) {
      return toast("Supervisor ID must be a positive whole number.");
    }
    const payload = { action: "approve" };
    if (supervisorId !== null) payload.supervisor_id = supervisorId;

    try {
      await client.patch(`/internships/placements/${currentId}/decision/`, payload);
      const selectedSupervisor = assignmentSupervisors.find((s) => Number(s.id) === supervisorId);
      setPlacements((ps) => ps.map((p) => (
        p.id === currentId
          ? {
              ...p,
              status: "active",
              supervisorId: supervisorId ?? p.supervisorId,
              supervisor: selectedSupervisor?.name || (supervisorId ? `Supervisor #${supervisorId}` : p.supervisor),
            }
          : p
      )));
      setModal(null);
      toast(`${current.student} approved successfully.`);
      refreshDataRef.current?.();
    } catch (error) {
      console.error("Could not approve placement:", error);
      toast(getApiErrorMessage(error, "approve this placement"));
    }
  };
  const openReject = () => { setReason(""); setModal("reject"); };
  const reject = async () => {
    if (!reason.trim()) return toast("Rejection reason is required.");
    if (!current) return;

    try {
      await client.patch(`/internships/placements/${currentId}/decision/`, {
        action: "reject",
        reason: reason.trim(),
      });
      setPlacements((ps) => ps.map((p) => (p.id === currentId ? { ...p, status: "rejected" } : p)));
      setModal(null);
      toast(`${current.student} rejected. Reason recorded.`);
      refreshDataRef.current?.();
    } catch (error) {
      console.error("Could not reject placement:", error);
      toast(getApiErrorMessage(error, "reject this placement"));
    }
  };
  const assignSupervisor = async () => {
    if (!current) return;

    const supervisorId = Number(assignSup);
    if (!assignSup.trim() || !Number.isInteger(supervisorId) || supervisorId < 1) {
      return toast("Enter a valid supervisor ID (positive whole number).");
    }
    try {
      await client.patch(`/internships/placements/${currentId}/assign-supervisor/`, {
        supervisor_id: supervisorId,
      });
      const selectedSupervisor = assignmentSupervisors.find((s) => Number(s.id) === supervisorId);
      setPlacements((ps) => ps.map((p) => (
        p.id === currentId
          ? { ...p, supervisorId, supervisor: selectedSupervisor?.name || `Supervisor #${supervisorId}` }
          : p
      )));
      setModal(null);
      toast(`Supervisor assigned to ${current.student}.`);
      refreshDataRef.current?.();
    } catch (error) {
      console.error("Could not assign supervisor:", error);
      toast(getApiErrorMessage(error, "assign the supervisor"));
    }
  };
  const addSupervisor = async () => {
    const firstName = form.firstName.trim(), lastName = form.lastName.trim(), email = form.email.trim();
    if (!firstName || !lastName || !email) return toast("Complete all fields.");

    try {
      await client.post("/auth/staff/create/", {
        email,
        first_name: firstName,
        last_name: lastName,
        role: "supervisor",
      });
      setSupervisors((items) => [
        ...items,
        { id: null, name: `${firstName} ${lastName}`, email, dept: "—", students: 0, active: 0 },
      ]);
      setForm({ firstName: "", lastName: "", email: "" });
      setModal(null);
      toast("Supervisor created successfully.");
      refreshDataRef.current?.();
    } catch (error) {
      console.error("Could not create supervisor:", error);
      toast(getApiErrorMessage(error, "create the supervisor account"));
    }
  };
  const finaliseGrade = async (grade) => {
    if (grade.company_score == null || grade.supervisor_score == null) {
      return toast("Both company and supervisor marks must be loaded before finalising.");
    }
    if (grade.placement_id) {
      try {
        await client.post(`/evaluations/${grade.placement_id}/finalise/`);
        toast(`Grade finalised for ${grade.student_name}.`);
        refreshDataRef.current?.();
      } catch (error) {
        console.error("Could not finalise grade:", error);
        toast(getApiErrorMessage(error, "finalise this grade"));
      }
      return;
    }
    const matches = placements.filter((placement) =>
      placement.studentId === grade.student_id &&
      placement.company.toLowerCase() === String(grade.company).toLowerCase()
    );
    if (matches.length !== 1) {
      return toast("Could not identify one matching placement for this grade.");
    }

    try {
      await client.post(`/evaluations/${matches[0].id}/finalise/`);
      toast(`Grade finalised for ${grade.student_name}.`);
      refreshDataRef.current?.();
    } catch (error) {
      console.error("Could not finalise grade:", error);
      toast(getApiErrorMessage(error, "finalise this grade"));
    }
  };
  const openEvaluationDetails = async (evaluation) => {
    const placementId = Number(evaluation.placementId);
    if (!Number.isInteger(placementId) || placementId < 1) {
      return toast("Could not identify the placement for this evaluation.");
    }

    const requestId = ++evaluationDetailRequestRef.current;
    setEvaluationDetailTarget(evaluation);
    setEvaluationDetail(null);
    setEvaluationDetailError("");
    setEvaluationDetailLoading(true);
    setModal("evaluation-details");
    try {
      const { data } = await client.get(`/evaluations/${placementId}/`);
      if (!data || typeof data !== "object") {
        throw new Error("Unexpected evaluation detail response.");
      }
      if (evaluationDetailRequestRef.current === requestId) setEvaluationDetail(data);
    } catch (error) {
      console.error("Could not load evaluation details:", error);
      if (evaluationDetailRequestRef.current === requestId) {
        setEvaluationDetailError(getApiErrorMessage(error, "load evaluation details"));
      }
    } finally {
      if (evaluationDetailRequestRef.current === requestId) setEvaluationDetailLoading(false);
    }
  };
  const closeEvaluationDetails = () => {
    evaluationDetailRequestRef.current += 1;
    setEvaluationDetailLoading(false);
    setModal(null);
  };
  const manageSup = (s) =>
    window.alert(`${s.name}\n${s.email}\n\nStudents: ${s.students}\nActive placements: ${s.active}`);
  const signInAgain = () => {
    ["accessToken", "refreshToken", "user", "userName"].forEach((key) => localStorage.removeItem(key));
    window.location.assign("/login");
  };

  const navBtn = (id, label, extra) => (
    <button className={`nav ${page === id ? "active" : ""}`} type="button" onClick={() => go(id)}>
      {label} {extra}
    </button>
  );
  const logClass = (status) => statusClass(status);

  return (
    <div className={`ouk ${dark ? "dark" : ""}`}>
      <style>{css}</style>

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="logo">
          <div className="logoicon">OUK</div>
          <div><h3>OUK Internship</h3><small>Management System</small></div>
        </div>
        <div className="mt">Main Menu</div>
        {navBtn("dashboard", "⌂ \u00a0 Dashboard")}
        {navBtn("placements", "▣ \u00a0 Placements", stats.pending > 0 && <span className="badge">{stats.pending}</span>)}
        {navBtn("supervisors", "♙ \u00a0 Supervisors")}
        {navBtn("logbooks", "▤ \u00a0 Logbooks")}
        {navBtn("evaluations", "✓ \u00a0 Evaluations")}
        {navBtn("grades", "★ \u00a0 Grades")}
        {navBtn("reports", "▥ \u00a0 Reports")}
        {navBtn("settings", "⚙ \u00a0 Settings")}
      </aside>

      <main className="main">
        <header className="top">
          <button className="menu" type="button" aria-label="Open navigation menu" onClick={() => setMenuOpen((o) => !o)}>☰</button>
          <div className="search">
            <span aria-hidden="true">🔎</span>
            <label className="sr-only" htmlFor="search">Search student or company</label>
            <input id="search" type="search" placeholder="Search student, company..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="actions">
            <button className="icon" type="button" aria-label="View notifications" onClick={() => toast("You have pending approvals and logbook reviews.")}>🔔</button>
            <button
              className="icon"
              type="button"
              aria-label="Refresh dashboard data"
              title={isRefreshing ? "Refreshing dashboard data..." : "Refresh dashboard data"}
              disabled={isRefreshing}
              onClick={() => refreshDataRef.current?.()}
            >
              {isRefreshing ? "…" : "⟳"}
            </button>
            <button className="icon" type="button" aria-label="Toggle dark mode" onClick={() => updateTheme(!dark)}>◐</button>
            <div className="profile">
              <div className="avatar">{initials(user.full_name || user.name || "Coordinator")}</div>
              <span><b>{user.full_name || user.name || "Coordinator"}</b><br /><small className="muted">{user.email || "Internship Office"}</small></span>
            </div>
          </div>
        </header>

        <div className="content">
          {apiLoading && <div role="status" className="muted">Loading coordinator data...</div>}
          {sessionExpired ? (
            <div role="alert" className="card" style={{ padding: 16, marginBottom: 16 }}>
              <b>Your session has expired.</b>
              <p style={{ margin: "8px 0 14px" }}>Sign in again to continue. Your dashboard data will reload after you sign in.</p>
              <button className="btn" type="button" onClick={signInAgain}>Sign in again</button>
            </div>
          ) : Object.entries(apiErrors).filter(([, error]) => error).map(([resource, error]) => (
            <div key={resource} role="alert" className="card" style={{ padding: 16, marginBottom: 16 }}>
              Could not load {resource}: {error}
            </div>
          ))}
          {page === "dashboard" && (
            <section>
              <div className="header">
                <div>
                  <h1>Hello coordinator👋</h1>
                  <div className="muted">
                    Here's what's happening with student internships today.
                    {lastChecked && <> Last checked {lastChecked.toLocaleTimeString()}.</>}
                  </div>
                </div>
              </div>
              <div className="stats">
                {[
                  ["Pending Approvals", stats.pending, "Requires your attention", "⏳"],
                  ["Active Placements", stats.active, "Currently on internship", "▣"],
                  ["Rejected Placements", stats.rejected, "All reported rejections", "!"],
                  ["No Supervisor", stats.unassigned, "Students need assignment", "♙"],
                ].map(([label, val, sub, ic]) => (
                  <div className="stat" key={label}>
                    <div><span>{label}</span><h2>{val}</h2><small className="muted">{sub}</small></div>
                    <div className="staticon">{ic}</div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="cardhead">
                  <div><h3>Placement Approval Queue</h3><div className="muted">Review and approve pending student placements.</div></div>
                  <button className="btn secondary" type="button" onClick={() => go("placements")}>View all</button>
                </div>
                <Table heads={["Student", "Company", "Role", "Dates", "Submitted", "Status", "Action"]}>
                  {pendingList.filter((x) => match(x.student, x.reg, x.company, x.role)).map((x) => (
                    <tr key={x.id}>
                      <td><div className="student"><div className="sa">{initials(x.student)}</div><div><b>{x.student}</b><br /><small className="muted">{x.reg}</small></div></div></td>
                      <td>{x.company}</td><td>{x.role}</td><td>{x.dates}</td><td>{x.submitted}</td>
                      <td><Status cls="pending">Pending</Status></td>
                      <td><button className="action" type="button" onClick={() => openPlacement(x)}>Review</button></td>
                    </tr>
                  ))}
                </Table>
              </div>

              <div className="lower">
                <div className="card">
                  <div className="cardhead">
                    <div><h3>Supervisor Overview</h3><div className="muted">Current supervisor assignments.</div></div>
                    <button className="btn secondary" type="button" onClick={() => go("supervisors")}>Manage</button>
                  </div>
                  {supervisors.length === 0 && <div className="row muted">No supervisors yet</div>}
                  {supervisors.slice(0, 3).map((s) => (
                    <div className="row" key={s.email}>
                      <div><b>{s.name}</b><br /><small className="muted">{s.dept}</small></div>
                      <b>{s.students} students</b>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <div className="cardhead">
                    <div><h3>Logbook Compliance</h3><div className="muted">Students requiring attention.</div></div>
                    <button className="btn secondary" type="button" onClick={() => go("logbooks")}>View</button>
                  </div>
                  <div className="row"><b>Submitted entries</b><b>{logStats.submitted}</b></div>
                  <div className="row"><b>Reviewed entries</b><b>{logStats.reviewed}</b></div>
                  <div className="row"><b>Draft entries</b><b>{logStats.draft}</b></div>
                </div>
              </div>
            </section>
          )}

          {page === "placements" && (
            <section>
              <div className="header"><div><h1>All Placements</h1><div className="muted">Manage and monitor all internship placements.</div></div></div>
              <div className="card">
                <div className="cardhead">
                  <div className="tabs">
                    {["all", "pending", "active", "rejected", "completed", "terminated"].map((t) => (
                      <button key={t} type="button" className={`tab ${filter === t ? "active" : ""}`} onClick={() => setFilter(t)}>
                        {t[0].toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <Table heads={["Student", "Company", "Role", "Supervisor", "Dates", "Status", "Action"]}>
                  {placements
                    .filter((x) => (filter === "all" || x.status === filter) && match(x.student, x.company, x.role, x.supervisor))
                    .map((x) => (
                      <tr key={x.id}>
                        <td>{x.student}</td><td>{x.company}</td><td>{x.role}</td>
                        <td>{x.supervisor || "Not Assigned"}</td><td>{x.dates}</td>
                        <td><Status cls={x.status}>{x.status}</Status></td>
                        <td><button className="action" type="button" onClick={() => openPlacement(x)}>View</button></td>
                      </tr>
                    ))}
                </Table>
              </div>
            </section>
          )}

          {page === "supervisors" && (
            <section>
              <div className="header">
                <div><h1>Supervisor Management</h1><div className="muted">Manage supervisor assignments and workloads.</div></div>
              </div>
              <div className="card">
                <Table heads={["Name", "Department", "Email", "Students", "Active", "Pending Reviews", "Visits", "Action"]}>
                  {supervisors.filter((s) => match(s.name, s.dept, s.email)).map((s) => (
                    <tr key={s.id ?? s.email}>
                      <td><b>{s.name}</b></td><td>{s.dept}</td><td>{s.email}</td><td>{s.students}</td><td>{s.active}</td>
                      <td>{s.pendingReviews ?? 0}</td><td>{s.visits ?? 0}</td>
                      <td><button className="action" type="button" onClick={() => manageSup(s)}>Manage</button></td>
                    </tr>
                  ))}
                </Table>
              </div>
            </section>
          )}

          {page === "logbooks" && (
            <section>
              <div className="header"><div><h1>Logbook Oversight</h1><div className="muted">Monitor student logbook compliance.</div></div>              </div>
              <div className="card">
                <Table heads={["Student", "Week", "Submitted", "Supervisor", "Status", "Action"]}>
                  {logs.filter((x) => match(x.student, x.week, x.supervisor, x.status)).map((x) => (
                    <tr key={x.id}>
                      <td>{x.student}</td><td>{x.week}</td><td>{x.submitted || "—"}</td><td>{x.supervisor || "—"}</td>
                      <td><Status cls={logClass(x.status)}>{x.status}</Status></td>
                      <td>
                        {Number.isInteger(Number(x.id)) && Number(x.id) > 0
                          ? <button className="action" type="button" onClick={() => openLogbook(x)}>View</button>
                          : <span className="muted">Unavailable</span>}
                      </td>
                    </tr>
                  ))}
                </Table>
              </div>
            </section>
          )}

          {page === "evaluations" && (
            <section>
              <div className="header"><div><h1>Evaluation Oversight</h1><div className="muted">Track internship evaluation progress.</div></div></div>
              <div className="card">
                <Table heads={["Student", "Company", "Supervisor", "Company Score", "UIMS Supervisor Marks", "Status", "Submitted", "Action"]}>
                  {evals.filter((x) => match(x.student, x.company, x.supervisor, x.status)).map((x) => (
                    <tr key={x.id}>
                      <td>{x.student}</td><td>{x.company}</td><td>{x.supervisor || "—"}</td>
                      <td>{x.company_score ?? "—"}</td><td>{x.supervisor_score ?? "—"}</td>
                      <td><Status cls={statusClass(x.status)}>{x.status}</Status></td>
                      <td>{x.submitted || "—"}</td>
                      <td>
                        {x.placementId && (
                          <button className="action" type="button" onClick={() => openEvaluationDetails(x)}>View marks</button>
                        )}
                        {x.readyToFinalise && x.placementId
                          ? <button className="action" type="button" onClick={() => finaliseGrade({
                              placement_id: x.placementId,
                              student_name: x.student,
                              student_id: x.student_id,
                              company: x.company,
                              supervisor: x.supervisor,
                              company_score: x.company_score,
                              supervisor_score: x.supervisor_score,
                              final_score: x.final_score,
                              letter_grade: x.letter_grade,
                              finalised_at: x.finalised_at,
                            })}>Finalise</button>
                          : <span className="muted">{x.readyToFinalise ? "Placement unavailable" : "Not ready"}</span>}
                      </td>
                    </tr>
                  ))}
                </Table>
              </div>
            </section>
          )}

          {page === "grades" && (
            <section>
              <div className="header"><div><h1>Intern Grades</h1><div className="muted">Review performance scores and finalise grades.</div></div></div>
              <div className="card">
                <Table heads={["Student", "Company", "Supervisor", "Company Score", "UIMS Supervisor Marks", "Final Score", "Grade", "Action"]}>
                  {grades.filter((g) => match(g.student_name, g.company, g.supervisor, g.student_id)).map((g) => {
                    const matchingPlacements = placements.filter((placement) =>
                      placement.studentId === g.student_id &&
                      placement.company.toLowerCase() === String(g.company).toLowerCase()
                    );
                    const hasPlacementId = Number.isInteger(Number(g.placement_id)) && Number(g.placement_id) > 0;
                    const canFinalise = !g.finalised_at
                      && g.company_score != null
                      && g.supervisor_score != null
                      && (hasPlacementId || matchingPlacements.length === 1);
                    return (
                      <tr key={`${g.student_id}-${g.company}`}>
                        <td><b>{g.student_name}</b></td><td>{g.company}</td><td>{g.supervisor || "—"}</td>
                        <td>{g.company_score ?? "—"}</td><td>{g.supervisor_score ?? "—"}</td><td><b>{g.final_score ?? "—"}</b></td>
                        <td><Status cls={g.finalised_at ? "completed" : "pending"}>{getLetterGrade(g, g.final_score) || "Pending"}</Status></td>
                        <td>
                          {g.finalised_at
                            ? <span className="muted">Finalised</span>
                            : <button className="action" type="button" disabled={!canFinalise} onClick={() => finaliseGrade(g)}>
                                {canFinalise ? "Finalise" : hasBothScores ? "Placement unavailable" : "Waiting for both scores"}
                              </button>}
                        </td>
                      </tr>
                    );
                  })}
                </Table>
              </div>
            </section>
          )}

          {page === "settings" && (
            <section>
              <div className="header">
                <div>
                  <h1>Settings</h1>
                  <div className="muted">Manage your coordinator account and dashboard preferences.</div>
                </div>
              </div>
              <div className="settings-grid">
                <div className="card settings-card">
                  <h2>Coordinator account</h2>
                  <div className="muted">Account details provided by the UIMS service.</div>
                  <div className="settings-field">
                    <span className="muted">Name</span>
                    <strong>{user.full_name || user.name || "Coordinator"}</strong>
                  </div>
                  <div className="settings-field">
                    <span className="muted">Email</span>
                    <strong>{user.email || "—"}</strong>
                  </div>
                  <div className="settings-field">
                    <span className="muted">Role</span>
                    <strong>{user.role || "Coordinator"}</strong>
                  </div>
                </div>

                <div className="card settings-card">
                  <h2>Dashboard preferences</h2>
                  <div className="muted">Preferences are saved in this browser.</div>
                  <div className="settings-field">
                    <label htmlFor="coordinator-theme"><b>Appearance</b></label>
                    <div className="muted">Choose a light or dark dashboard theme.</div>
                    <select
                      className="settings-control"
                      id="coordinator-theme"
                      value={dark ? "dark" : "light"}
                      onChange={(event) => updateTheme(event.target.value === "dark")}
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  </div>
                  <div className="settings-field">
                    <label htmlFor="coordinator-default-page"><b>Default landing page</b></label>
                    <div className="muted">Open this page when you enter the coordinator dashboard.</div>
                    <select
                      className="settings-control"
                      id="coordinator-default-page"
                      value={defaultPage}
                      onChange={(event) => updateDefaultPage(event.target.value)}
                    >
                      {COORDINATOR_PAGE_OPTIONS.map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="settings-field">
                    <label htmlFor="coordinator-refresh-interval"><b>Automatic data refresh</b></label>
                    <div className="muted">Choose how often dashboard data refreshes in the background.</div>
                    <select
                      className="settings-control"
                      id="coordinator-refresh-interval"
                      value={refreshIntervalSeconds}
                      onChange={(event) => updateRefreshInterval(Number(event.target.value))}
                    >
                      <option value={0}>Off</option>
                      <option value={15}>Every 15 seconds</option>
                      <option value={30}>Every 30 seconds</option>
                      <option value={60}>Every minute</option>
                    </select>
                  </div>
                  <button className="btn secondary" type="button" onClick={resetPreferences}>Restore defaults</button>
                </div>
              </div>
            </section>
          )}

          {page === "reports" && (
            <section>
              <div className="header">
                <div>
                  <h1>Institution Reports</h1>
                  <div className="muted">Live summaries and records from the reporting API.</div>
                </div>
              </div>
              <div className="card">
                <div className="cardhead">
                  <div className="tabs" role="tablist" aria-label="Report views">
                    {["overview", "placements", "departments", "performance", "supervisors"].map((view) => (
                      <button
                        key={view}
                        type="button"
                        role="tab"
                        aria-selected={reportView === view}
                        className={`tab ${reportView === view ? "active" : ""}`}
                        onClick={() => setReportView(view)}
                      >
                        {view[0].toUpperCase() + view.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {reportView === "overview" && (
                  <>
                    {reportAnalytics ? (
                      <div className="stats" style={{ padding: 18, marginBottom: 0 }}>
                        {[
                          ["Students", reportAnalytics.users?.students],
                          ["Supervisors", reportAnalytics.users?.supervisors],
                          ["Coordinators", reportAnalytics.users?.coordinators],
                          ["Placements", reportAnalytics.placements?.total],
                          ["Pending Placements", reportAnalytics.placements?.pending],
                          ["Active Placements", reportAnalytics.placements?.active],
                          ["Completed Placements", reportAnalytics.placements?.completed],
                          ["Rejected Placements", reportAnalytics.placements?.rejected],
                          ["Logbooks", reportAnalytics.logbooks?.total],
                          ["Pending Reviews", reportAnalytics.logbooks?.pending_review],
                          ["Reviewed Logbooks", reportAnalytics.logbooks?.reviewed],
                          ["Graded Placements", reportAnalytics.grades?.total_graded],
                        ].map(([label, value]) => (
                          <div className="stat" key={label}>
                            <div><span>{label}</span><h2>{value ?? "—"}</h2></div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="row muted">Analytics are not available yet.</div>
                    )}
                    {performanceReport?.summary && (
                      <div className="stats" style={{ padding: 18, marginBottom: 0 }}>
                        {[
                          ["Average Score", performanceReport.summary.average_score],
                          ["Highest Score", performanceReport.summary.highest_score],
                          ["Lowest Score", performanceReport.summary.lowest_score],
                        ].map(([label, value]) => (
                          <div className="stat" key={label}>
                            <div><span>{label}</span><h2>{value ?? "—"}</h2></div>
                          </div>
                        ))}
                      </div>
                    )}
                    <Table heads={["Top Company", "Placements"]}>
                      {(reportAnalytics?.top_companies || []).map((company) => (
                        <tr key={company.company}><td>{company.company}</td><td>{company.placements}</td></tr>
                      ))}
                    </Table>
                  </>
                )}

                {reportView === "placements" && (
                  <Table heads={["Student", "Student ID", "Company", "Status", "Supervisor", "Dates", "Final Grade"]}>
                    {(placementReport?.results || []).filter((item) => match(item.student_name, item.student_id, item.company, item.status, item.supervisor)).map((item) => (
                      <tr key={item.placement_id}>
                        <td>{item.student_name}</td><td>{item.student_id}</td><td>{item.company}</td><td><Status cls={statusClass(item.status)}>{item.status}</Status></td>
                        <td>{item.supervisor || "—"}</td><td>{[item.internship_start, item.internship_end].filter(Boolean).join(" - ") || "—"}</td>
                        <td>{getLetterGrade(item, item.final_score) || "—"}{item.final_score != null ? ` (${item.final_score})` : ""}</td>
                      </tr>
                    ))}
                  </Table>
                )}

                {reportView === "departments" && (
                  <Table heads={["Department", "Placements", "Active", "Completed", "Programs", "Companies"]}>
                    {(departmentalReport?.results || []).filter((item) => match(item.department, ...Object.keys(item.programs || {}), ...(item.companies || []))).map((item) => (
                      <tr key={item.department}>
                        <td>{item.department}</td><td>{item.total}</td><td>{item.active}</td><td>{item.completed}</td>
                        <td>{Object.entries(item.programs || {}).map(([program, count]) => `${program}: ${count}`).join(", ") || "—"}</td>
                        <td>{(item.companies || []).join(", ") || "—"}</td>
                      </tr>
                    ))}
                  </Table>
                )}

                {reportView === "performance" && (
                  <Table heads={["Student", "Student ID", "Program", "Company", "Supervisor", "Company Score", "Supervisor Score", "Final Score", "Grade"]}>
                    {(performanceReport?.results || grades).filter((item) => match(item.student_name, item.student_id, item.program, item.company, item.supervisor, item.letter_grade)).map((item) => (
                      <tr key={`${item.student_id}-${item.company}`}>
                        <td>{item.student_name}</td><td>{item.student_id}</td><td>{item.program}</td><td>{item.company}</td>
                        <td>{item.supervisor}</td><td>{item.company_score}</td><td>{item.supervisor_score}</td><td>{item.final_score}</td><td>{getLetterGrade(item, item.final_score) || "—"}</td>
                      </tr>
                    ))}
                  </Table>
                )}

                {reportView === "supervisors" && (
                  <Table heads={["Supervisor", "Email", "Active Students", "Completed Students", "Total Students", "Pending Reviews", "Visits"]}>
                    {supervisors.filter((item) => match(item.name, item.email)).map((item) => (
                      <tr key={item.email}>
                        <td>{item.name}</td><td>{item.email}</td><td>{item.active}</td><td>{item.completed ?? 0}</td>
                        <td>{item.students}</td><td>{item.pendingReviews}</td><td>{item.visits}</td>
                      </tr>
                    ))}
                  </Table>
                )}
              </div>
            </section>
          )}
        </div>
      </main>

      {modal === "placement" && current && (
        <Modal
          title="Placement Details"
          onClose={() => setModal(null)}
          footer={
            <>
              {current.status === "pending" ? (
                <>
                  <button className="btn secondary" type="button" onClick={openReject}>Reject</button>
                  <button className="btn success" type="button" onClick={approve}>✓ Approve Placement</button>
                </>
              ) : current.status === "active" ? (
                <button className="btn success" type="button" onClick={assignSupervisor}>Save Supervisor</button>
              ) : (
                <button className="btn secondary" type="button" onClick={() => setModal(null)}>Close</button>
              )}
            </>
          }
        >
          <div className="details">
            {[["Student", current.student], ["Company", current.company], ["Role", current.role], ["Dates", current.dates]].map(([l, v]) => (
              <div className="detail" key={l}><span className="detail-label">{l}</span><b>{v}</b></div>
            ))}
          </div>
          <div className="formgroup">
            <label htmlFor="msup">Assign Supervisor</label>
            <select
              id="msup"
              value={assignSup}
              onChange={(e) => setAssignSup(e.target.value)}
              disabled={!assignmentSupervisors.some((supervisor) => supervisor.id != null)}
            >
              <option value="">{current.status === "pending" ? "Assign later" : "Select a supervisor"}</option>
              {assignmentSupervisors
                .filter((supervisor) => supervisor.id != null)
                .map((supervisor) => (
                  <option key={supervisor.id} value={supervisor.id}>
                    {supervisor.name}{supervisor.email ? ` (${supervisor.email})` : ""}
                  </option>
                ))}
            </select>
            {apiErrors["assignment supervisors"] ? (
              <small className="muted">{apiErrors["assignment supervisors"]}</small>
            ) : !assignmentSupervisors.some((supervisor) => supervisor.id != null) ? (
              <small className="muted">No active supervisors are available for assignment.</small>
            ) : (
              null
            )}
          </div>
        </Modal>
      )}

      {modal === "reject" && (
        <Modal
          title="Reject Placement"
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn secondary" type="button" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn danger" type="button" onClick={reject}>Reject Placement</button>
            </>
          }
        >
          <div className="formgroup">
            <label htmlFor="reason">Reason *</label>
            <textarea id="reason" placeholder="Enter the reason for rejection..." value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
        </Modal>
      )}

      {modal === "supervisor" && (
        <Modal
          title="Add Supervisor"
          onClose={() => setModal(null)}
          footer={
            <>
              <button className="btn secondary" type="button" onClick={() => setModal(null)}>Cancel</button>
              <button className="btn" type="button" onClick={addSupervisor}>Save Supervisor</button>
            </>
          }
        >
          <div className="formgroup">
            <label htmlFor="sfirst">First Name</label>
            <input id="sfirst" type="text" autoComplete="given-name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
          </div>
          <div className="formgroup">
            <label htmlFor="slast">Last Name</label>
            <input id="slast" type="text" autoComplete="family-name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
          </div>
          <div className="formgroup">
            <label htmlFor="semail">Email</label>
            <input id="semail" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
        </Modal>
      )}

      {modal === "evaluation-details" && (
        <Modal
          title={`Evaluation Details${evaluationDetailTarget?.student ? ` — ${evaluationDetailTarget.student}` : ""}`}
          onClose={closeEvaluationDetails}
          footer={<button className="btn secondary" type="button" onClick={closeEvaluationDetails}>Close</button>}
        >
          {evaluationDetailLoading && <p role="status">Loading posted marks…</p>}
          {evaluationDetailError && (
            <div role="alert">
              <p>{evaluationDetailError}</p>
              <button className="action" type="button" onClick={() => openEvaluationDetails(evaluationDetailTarget)}>Try again</button>
            </div>
          )}
          {evaluationDetail && Object.entries(evaluationDetail).map(([key, value]) => (
            <section className="evaluation-detail-group" key={key}>
              <h4>{evaluationDetailLabel(key)}</h4>
              <EvaluationDetailValue value={value} />
            </section>
          ))}
        </Modal>
      )}

      <div className={`toast ${toastShow ? "show" : ""}`}>{toastMsg}</div>
    </div>
  );
}
