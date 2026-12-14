import { useState, useEffect, useCallback } from "react";
import client from "../api/client";
import "./evaluationsPage.css";

function toPrimitiveText(val, fallback = "") {
    if (val === null || val === undefined || val === "") return fallback;
    if (typeof val === "string" || typeof val === "number") return String(val);
    if (typeof val === "object") {
        const candidate =
            val.letter_grade ??
            val.grade ??
            val.final_score ??
            val.supervisor_score ??
            val.company_score ??
            val.total_score ??
            val.score ??
            val.value ??
            val.label ??
            "";
        if (typeof candidate === "string" || typeof candidate === "number") {
            return String(candidate);
        }
    }
    return fallback;
}

function extractGradeRecord(data) {
    if (!data) return null;

    const item = Array.isArray(data)
        ? data[0] ?? null
        : Array.isArray(data?.results)
        ? data.results[0] ?? null
        : typeof data === "object"
        ? data
        : null;

    if (!item || typeof item !== "object") return null;

    if (item.final_grade && typeof item.final_grade === "object") {
        return {
            ...item,
            ...item.final_grade,
            breakdown: item.breakdown ?? item.final_grade.breakdown ?? null,
        };
    }

    return item;
}

export default function EvaluationsPage({ onBack }) {
    const [evaluations, setEvaluations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchEvaluationResults = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const res = await client.get("/evaluations/my-results/");
            setEvaluations(res.data);
        } catch (err) {
            console.error("Error fetching evaluation results:", err);
            const msg =
                err.response?.data?.detail ||
                err.response?.data?.message ||
                "Unable to load evaluation results.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchEvaluationResults();
    }, [fetchEvaluationResults]);

    const record = extractGradeRecord(evaluations);
    const breakdownObj =
        record?.breakdown && typeof record.breakdown === "object"
            ? record.breakdown
            : null;

    const rawFinalGrade =
        record?.letter_grade ??
        (typeof record?.final_grade === "string" ? record.final_grade : null) ??
        breakdownObj?.letter_grade ??
        record?.grade ??
        record?.overall_grade ??
        null;

    const finalGrade = toPrimitiveText(rawFinalGrade, "Pending") || "Pending";

    const totalScore = toPrimitiveText(
        record?.final_score ??
            breakdownObj?.final_score ??
            record?.total_score ??
            record?.score ??
            record?.percentage ??
            null,
        ""
    );

    const companyScore = toPrimitiveText(
        record?.company_score ??
            record?.company_evaluation?.total_score ??
            breakdownObj?.company_score ??
            null,
        ""
    );

    const supervisorScore = toPrimitiveText(
        record?.supervisor_score ??
            record?.supervisor_evaluation?.total_score ??
            breakdownObj?.supervisor_score ??
            null,
        ""
    );

    const weighting = toPrimitiveText(
        breakdownObj?.weighting ?? record?.weighting ?? "",
        ""
    );

    const remarksParts = [
        record?.coordinator_remarks
            ? `Coordinator: ${toPrimitiveText(record.coordinator_remarks)}`
            : "",
        record?.company_evaluation?.remarks
            ? `Company: ${toPrimitiveText(record.company_evaluation.remarks)}`
            : "",
        record?.supervisor_evaluation?.remarks
            ? `Supervisor: ${toPrimitiveText(record.supervisor_evaluation.remarks)}`
            : "",
    ].filter(Boolean);

    const remarks =
        remarksParts.length > 0
            ? remarksParts.join(" | ")
            : toPrimitiveText(
                  record?.remarks ??
                      record?.comments ??
                      record?.feedback ??
                      record?.supervisor_comments ??
                      "",
                  ""
              );

    const rawCriteria = Array.isArray(record?.criteria)
        ? record.criteria
        : Array.isArray(record?.items)
        ? record.items
        : Array.isArray(record?.results)
        ? record.results
        : [];

    const criteriaBreakdown = rawCriteria.filter(
        (item) =>
            item &&
            (item.criterion ||
                item.title ||
                item.name ||
                item.score !== undefined ||
                item.marks !== undefined ||
                item.grade !== undefined ||
                item.comment ||
                item.remarks)
    );

    const scoreComponents = [];
    if (companyScore !== "") {
        scoreComponents.push({
            label: "Company Evaluation",
            value: companyScore,
            note:
                toPrimitiveText(record?.company_evaluation?.remarks) ||
                (weighting ? `Part of ${weighting}` : ""),
        });
    }
    if (supervisorScore !== "") {
        scoreComponents.push({
            label: "Supervisor Evaluation",
            value: supervisorScore,
            note:
                toPrimitiveText(record?.supervisor_evaluation?.remarks) ||
                (weighting ? `Part of ${weighting}` : ""),
        });
    }

    const isEmpty =
        !record ||
        (Array.isArray(evaluations) && evaluations.length === 0) ||
        (Array.isArray(evaluations?.results) && evaluations.results.length === 0) ||
        (typeof evaluations === "object" &&
            !Array.isArray(evaluations) &&
            Object.keys(evaluations).length === 0);

    return (
        <div className="evaluations-page-wrapper">
            <div className="logbook-section-card evaluations-card">
                <div className="evaluations-header">
                    <h3>My Evaluation Results & Final Grade</h3>
                    <div className="evaluations-actions">
                        <button
                            type="button"
                            className="submit-logbook-btn"
                            onClick={fetchEvaluationResults}
                        >
                            Refresh
                        </button>
                        {onBack && (
                            <button
                                type="button"
                                className="submit-logbook-btn"
                                onClick={onBack}
                            >
                                Back to Dashboard
                            </button>
                        )}
                    </div>
                </div>

                {loading ? (
                    <p className="evaluations-status-msg">
                        Loading your evaluation results...
                    </p>
                ) : error ? (
                    <div className="evaluations-error-box">
                        <p className="evaluations-error-text">{error}</p>
                        <button
                            type="button"
                            className="submit-logbook-btn"
                            onClick={fetchEvaluationResults}
                        >
                            Try again
                        </button>
                    </div>
                ) : isEmpty ? (
                    <div className="evaluations-empty-box">
                        <h4 className="evaluations-empty-title">
                            No Evaluation Results Yet
                        </h4>
                        <p className="evaluations-empty-text">
                            Your evaluation results and final grade have not been
                            published yet.
                        </p>
                    </div>
                ) : (
                    <div>
                        <div className="dash-stats-row evaluations-summary-row">
                            <div className="stat-box">
                                <span className="stat-label">Final Grade</span>
                                <span className="stat-value">{finalGrade}</span>
                            </div>
                            {totalScore !== "" && (
                                <div className="stat-box">
                                    <span className="stat-label">Total Score</span>
                                    <span className="stat-value">{totalScore}</span>
                                </div>
                            )}
                            {companyScore !== "" && (
                                <div className="stat-box">
                                    <span className="stat-label">Company Score</span>
                                    <span className="stat-value">{companyScore}</span>
                                </div>
                            )}
                            {supervisorScore !== "" && (
                                <div className="stat-box">
                                    <span className="stat-label">Supervisor Score</span>
                                    <span className="stat-value">{supervisorScore}</span>
                                </div>
                            )}
                        </div>

                        {scoreComponents.length > 0 && (
                            <div className="evaluations-breakdown-card">
                                <h4 className="evaluations-breakdown-title">
                                    Score Breakdown
                                </h4>
                                <div className="logbook-table-container">
                                    {scoreComponents.map((part, idx) => (
                                        <div
                                            className="logbook-row"
                                            key={part.label ?? idx}
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                padding: "12px 0",
                                                borderBottom: "1px solid #eee",
                                            }}
                                        >
                                            <span className="log-date">{part.label}</span>
                                            <span className="log-desc evaluations-criterion-desc">
                                                {part.note}
                                            </span>
                                            <span className="log-status reviewed">
                                                {part.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {criteriaBreakdown.length > 0 && (
                            <div className="evaluations-breakdown-card">
                                <h4 className="evaluations-breakdown-title">
                                    Evaluation Breakdown
                                </h4>
                                <div className="logbook-table-container">
                                    {criteriaBreakdown.map((item, idx) => (
                                        <div
                                            className="logbook-row"
                                            key={item.id ?? idx}
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                padding: "12px 0",
                                                borderBottom: "1px solid #eee",
                                            }}
                                        >
                                            <span className="log-date">
                                                {toPrimitiveText(
                                                    item.criterion ??
                                                        item.title ??
                                                        item.name,
                                                    `Criterion ${idx + 1}`
                                                )}
                                            </span>
                                            <span className="log-desc evaluations-criterion-desc">
                                                {toPrimitiveText(
                                                    item.comment ??
                                                        item.remarks ??
                                                        item.notes ??
                                                        ""
                                                )}
                                            </span>
                                            <span className="log-status reviewed">
                                                {toPrimitiveText(
                                                    item.score ??
                                                        item.marks ??
                                                        item.grade ??
                                                        ""
                                                )}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {remarks && (
                            <div className="evaluations-remarks-box">
                                <strong>Remarks:</strong>
                                <p className="evaluations-remarks-text">{remarks}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
