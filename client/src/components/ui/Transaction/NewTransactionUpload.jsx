
import { useMemo, useRef, useState } from "react";

import { formatSize, formatAmount } from "@/utils/formatter";
import { validateFile, uploadForPreview } from "@/utils/file";
import { ALLOWED_FILE_EXT, IMPORT_URL, USE_MOCK } from "@/config/config";


const SAMPLE_CSV =
  "date,description,amount,type\n" +
  "2026-11-01,Salary,3200.00,credit\n" +
  "2026-11-03,Grocery shopping,84.35,debit\n";



async function importRows(rows) {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 900));
    return { imported: rows.length };
  }
  const res = await fetch(IMPORT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rows }),
  });
  if (!res.ok) throw new Error(`The server responded with ${res.status}.`);
  return res.json();
}


export default function NewTransactionUpload() {
  const inputRef = useRef(null);

  const [step, setStep] = useState("idle"); // idle | uploading | preview | importing | done
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [onlyIssues, setOnlyIssues] = useState(false);
  const [dupMode, setDupMode] = useState("skip"); // skip | import
  const [result, setResult] = useState(null);

  /* ---------- derived data ---------- */
  const issueRows = rows.filter((r) => r.issues.length > 0); // rows with issues
  const dupRows = rows.filter((r) => r.duplicate && r.issues.length === 0);  // just duplicates, no issues

  // rows that are ready to be imported (no issues, and either not a duplicate or dupMode is "import")
  const importable = useMemo( () =>rows.filter((r) => r.issues.length === 0 && (dupMode === "import" || !r.duplicate)),
    [rows, dupMode]
  );

  const visibleRows = onlyIssues ? rows.filter((r) => r.issues.length > 0 || r.duplicate) : rows;

  /* ---------- actions ---------- */
  function reset() {
    setStep("idle");
    setFile(null);
    setRows([]);
    setProgress(0);
    setError(null);
    setResult(null);
    setOnlyIssues(false);
    setDupMode("skip");
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleFile(selectedFile) {
    if (!selectedFile) return;
    setError(null);

    const problem = validateFile(selectedFile);
    if (problem) {
      setError(problem);
      return;
    }

    setFile(selectedFile);
    setProgress(0);
    setStep("uploading");

    try {
      const data = await uploadForPreview(selectedFile, setProgress);
      const prepared = (data.rows || []).map((r, i) => ({
        ...r,
        id: i,
        issues: r.issues || [],
        duplicate: !!r.duplicate,
      }));

      if (prepared.length === 0) {
        throw new Error("We couldn't find any transactions in that file.");
      }
      setRows(prepared);
      setStep("preview");
    } catch (err) {
      setError(err.message);
      setStep("idle");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  }

  function removeRow(id) {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }

  async function confirmImport() {
    setError(null);
    setStep("importing");
    try {
      const payload = importable.map(({ id, issues, duplicate, ...rest }) => rest); 
      const data = await importRows(payload);
      setResult({
        imported: data.imported ?? payload.length,
        skipped: rows.length - payload.length,
      });
      setStep("done");
    } catch (err) {
      setError(`Import failed. ${err.message}`);
      setStep("preview");
    }
  }

  function downloadSample() {
    const blob = new Blob([SAMPLE_CSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample-statement.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ---------- render ---------- */
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Upload a statement
        </h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Import transactions from a bank statement. You can review everything
          before it is saved.
        </p>
      </header>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start justify-between gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="shrink-0 font-medium underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ---------------- Step: choose a file ---------------- */}
      {(step === "idle" || step === "uploading") && (
        <section aria-label="Choose a file">
          <label
            htmlFor="statement-file"
            onDragOver={(e) => {
              e.preventDefault();
              if (step === "idle") setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={step === "idle" ? onDrop : undefined}
            className={[
              "flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors sm:py-14",
              "focus-within:ring-4 focus-within:ring-secondaryColor",
              step === "uploading"
                ? "cursor-default border-slate-300 bg-slate-50"
                : dragging
                ? "cursor-pointer border-green-500 bg-green-50"
                : "cursor-pointer border-slate-300 bg-white hover:border-green-500 hover:bg-green-50/50",
            ].join(" ")}
          >
            <input
              ref={inputRef}
              id="statement-file"
              type="file"
              accept={ALLOWED_FILE_EXT.join(",")}
              disabled={step === "uploading"}
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="sr-only"
            />

            {step === "idle" ? (
              <>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="mb-3 h-10 w-10 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 16V4m0 0L7 9m5-5 5 5" />
                  <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
                <p className="text-base font-medium text-slate-900">
                  <span className="text-[#148a3c] underline underline-offset-2">
                    Choose a file
                  </span>{" "}
                  <span className="hidden sm:inline">or drag it here</span>
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  CSV or Excel, up to 5 MB
                </p>
              </>
            ) : (
              <div className="w-full max-w-sm" aria-live="polite">
                <p className="truncate text-sm font-medium text-slate-900">
                  {file?.name}
                </p>
                <p className="mb-3 text-xs text-slate-500">
                  Reading your file... {progress}%
                </p>
                <div
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
                >
                  <div
                    className="h-full rounded-full bg-green-500 transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </label>

          <div className="mt-4 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>Your file is only used to import transactions.</p>
            <button
              type="button"
              onClick={downloadSample}
              className="self-start font-medium text-[#148a3c] underline underline-offset-2 hover:text-[#0f6b2e] sm:self-auto"
            >
              Download a sample file
            </button>
          </div>
        </section>
      )}

      {/* ---------------- Step: preview ---------------- */}
      {(step === "preview" || step === "importing") && (
        <section aria-label="Review transactions">
          {/* File bar */}
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">
                {file?.name}
              </p>
              <p className="text-xs text-slate-500">
                {file ? formatSize(file.size) : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              disabled={step === "importing"}
              className="shrink-0 rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50"
            >
              Use a different file
            </button>
          </div>

          {/* Summary */}
          <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-100 px-4 py-3">
              <p className="text-2xl font-semibold text-slate-900">{rows.length}</p>
              <p className="text-sm text-slate-600">transactions found</p>
            </div>
            <div
              className={`rounded-lg px-4 py-3 ${
                issueRows.length ? "bg-amber-50" : "bg-slate-100"
              }`}
            >
              <p className="text-2xl font-semibold text-slate-900">
                {issueRows.length}
              </p>
              <p className="text-sm text-slate-600">need attention</p>
            </div>
            <div
              className={`rounded-lg px-4 py-3 ${
                dupRows.length ? "bg-amber-50" : "bg-slate-100"
              }`}
            >
              <p className="text-2xl font-semibold text-slate-900">
                {dupRows.length}
              </p>
              <p className="text-sm text-slate-600">possible duplicates</p>
            </div>
          </div>

          {/* Controls */}
          <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={onlyIssues}
                onChange={(e) => setOnlyIssues(e.target.checked)}
                className="h-4 w-4 accent-green-500"
              />
              Show only rows with issues or duplicates
            </label>

            {dupRows.length > 0 && (
              <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700">
                <legend className="sr-only">Duplicate handling</legend>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="dup"
                    checked={dupMode === "skip"}
                    onChange={() => setDupMode("skip")}
                    className="accent-green-500"
                  />
                  Skip duplicates
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="dup"
                    checked={dupMode === "import"}
                    onChange={() => setDupMode("import")}
                    className="accent-green-500"
                  />
                  Import anyway
                </label>
              </fieldset>
            )}
          </div>

          {issueRows.length > 0 && (
            <p className="mb-3 text-sm text-amber-800">
              Rows with issues are skipped on import. Remove them, or fix the
              file and upload it again.
            </p>
          )}

          {/* Table (tablet and up) */}
          <div className="hidden overflow-x-auto rounded-lg border border-slate-200 md:block">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-2.5 font-medium">Date</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">Description</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">Category</th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">Amount</th>
                  <th scope="col" className="px-4 py-2.5 font-medium">Status</th>
                  <th scope="col" className="px-4 py-2.5"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {visibleRows.map((r) => (
                  <tr key={r.id} className={r.issues.length ? "bg-amber-50/60" : ""}>
                    <td className="whitespace-nowrap px-4 py-2.5 text-slate-700">
                      {r.date || "-"}
                    </td>
                    <td className="max-w-xs truncate px-4 py-2.5 text-slate-900">
                      {r.description}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{r.category || "-"}</td>
                    <td
                      className={`whitespace-nowrap px-4 py-2.5 text-right font-medium ${
                        r.type === "credit" ? "text-[#148a3c]" : "text-slate-900"
                      }`}
                    >
                      {formatAmount(r)}
                    </td>
                    <td className="px-4 py-2.5">
                      <StatusBadge row={r} />
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => removeRow(r.id)}
                        className="text-slate-500 hover:text-red-700"
                        aria-label={`Remove ${r.description}`}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards (phones) */}
          <ul className="space-y-2 md:hidden">
            {visibleRows.map((r) => (
              <li
                key={r.id}
                className={`rounded-lg border px-4 py-3 ${
                  r.issues.length
                    ? "border-amber-300 bg-amber-50/60"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 wrap-break-word text-sm font-medium text-slate-900">
                    {r.description}
                  </p>
                  <p
                    className={`shrink-0 text-sm font-semibold ${
                      r.type === "credit" ? "text-[#148a3c]" : "text-slate-900"
                    }`}
                  >
                    {formatAmount(r)}
                  </p>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {r.date || "No date"} {r.category ? `· ${r.category}` : ""}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <StatusBadge row={r} />
                  <button
                    type="button"
                    onClick={() => removeRow(r.id)}
                    className="text-xs font-medium text-slate-500 hover:text-red-700"
                    aria-label={`Remove ${r.description}`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {visibleRows.length === 0 && (
            <p className="rounded-lg border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
              {rows.length === 0
                ? "All rows were removed."
                : "No rows with issues. Nice."}
            </p>
          )}

          {/* Action bar (sticks to the bottom on small screens) */}
          <div className="sticky bottom-0 -mx-4 mt-6 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={reset}
                disabled={step === "importing"}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-secondaryColor disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmImport}
                disabled={importable.length === 0 || step === "importing"}
                className="rounded-lg bg-green-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#148a3c] focus:outline-none focus-visible:ring-4 focus-visible:ring-secondaryColor disabled:cursor-not-allowed disabled:opacity-50"
              >
                {step === "importing"
                  ? "Importing..."
                  : `Import ${importable.length} transaction${
                      importable.length === 1 ? "" : "s"
                    }`}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Step: done ---------------- */}
      {step === "done" && result && (
        <section
          aria-live="polite"
          className="rounded-xl border border-green-200 bg-green-50 px-5 py-8 text-center"
        >
          <h2 className="text-xl font-semibold text-slate-900">Import complete</h2>
          <p className="mt-2 text-slate-700">
            {result.imported} imported
            {result.skipped > 0 ? `, ${result.skipped} skipped` : ""}.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <a
              href="/transactions"
              className="rounded-lg bg-green-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#148a3c] focus:outline-none focus-visible:ring-4 focus-visible:ring-secondaryColor"
            >
              View transactions
            </a>
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-secondaryColor"
            >
              Upload another statement
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */
function StatusBadge({ row }) {
  if (row.issues.length > 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
        {row.issues.join(", ")}
      </span>
    );
  }
  if (row.duplicate) {
    return (
      <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-900">
        Possible duplicate
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-900">
      Ready
    </span>
  );
}
