import { useState } from "react";
import { useNavigate } from "react-router-dom";
import emptyForm, {validate} from '@/utils/form';


const API_URL = "http://localhost:8000/transactions"; // change to your FastAPI URL

const CATEGORIES = [
    "Food","Transport", "Bills",
    "Salary","Shopping","Entertainment",
    "Health","Education","Transfer","Other",
];
const METHODS = ["Card", "Bank transfer", "Cash", "Wallet", "POS", "USSD"];

const ACCOUNTS = ["Main account", "Savings", "Business"]; //



const NewTransactionEntry = () => {
    let navigate = useNavigate()
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null); // { kind: "success" | "error", text }
    const [form, setForm] = useState(emptyForm(ACCOUNTS));

    function handleSubmit(e) {
        e.preventDefault();
        submit(false);
    }

  function update(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    // clear that field's error as soon as the user edits it 
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleChange(e) {
      const { name, value, type, checked } = e.target;
      update(name, type === "checkbox" ? checked : value);
  }

  async function submit(addAnother) {
      setMessage(null);
  
      const found = validate(form);
      setErrors(found);
      if (Object.keys(found).length > 0) return;
  
      // The backend should generate the ID and the status, so they are not sent.
      // Amounts go as numbers, not formatted strings like "$50.00".
      const payload = {
      type: form.type,
      amount: Number(form.amount),
      date: new Date(form.date).toISOString(),
      description: form.description.trim(),
      category: form.category,
      counterparty: form.counterparty.trim() || null,
      account: form.account,
      method: form.method || null,
      fee: form.fee === "" ? 0 : Number(form.fee),
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      notes: form.notes.trim() || null,
      recurring: form.recurring,
      };
  
      setSaving(true);
      try {
      const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
      });
  
      if (!res.ok) {
          throw new Error(`The server responded with ${res.status}.`);
      }
  
      if (addAnother) {
          setForm(emptyForm(ACCOUNTS));
          setMessage({ kind: "success", text: "Transaction saved. Add the next one." });
      } else {
          navigate("/transactions");
      }
      } catch (err) {
      setMessage({
          kind: "error",
          text: `Could not save the transaction. ${err.message} Check your connection and try again.`,
      });
      } finally {
      setSaving(false);
      }
  }
  return (
    <div className="nt-layout">
          <form className="nt-form" onSubmit={handleSubmit} noValidate>
            {message && (
              <div className={`nt-message nt-message--${message.kind}`} role="status">
                {message.text}
              </div>
            )}
            {/* Type */}
            <fieldset className="nt-type">
              <legend>Type</legend>
              <label className={form.type === "debit" ? "is-on is-debit" : ""}>
                <input
                  type="radio"
                  name="type"
                  value="debit"
                  checked={form.type === "debit"}
                  onChange={handleChange}
                />
                Money out
              </label>
              <label className={form.type === "credit" ? "is-on is-credit" : ""}>
                <input
                  type="radio"
                  name="type"
                  value="credit"
                  checked={form.type === "credit"}
                  onChange={handleChange}
                />
                Money in
              </label>
            </fieldset>
            {/* Amount + date */}
            <div className="nt-row">
              <div className="nt-field">
                <label htmlFor="amount">Amount</label>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={handleChange}
                  aria-invalid={!!errors.amount}
                  aria-describedby={errors.amount ? "amount-error" : undefined}
                />
                {errors.amount && (
                  <span className="nt-error" id="amount-error">
                    {errors.amount}
                  </span>
                )}
              </div>
              <div className="nt-field">
                <label htmlFor="date">Date and time</label>
                <input
                  id="date"
                  name="date"
                  type="datetime-local"
                  value={form.date}
                  onChange={handleChange}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
                {errors.date && (
                  <span className="nt-error" id="date-error">
                    {errors.date}
                  </span>
                )}
              </div>
            </div>
            {/* Description */}
            <div className="nt-field">
              <label htmlFor="description">Description</label>
              <input
                id="description"
                name="description"
                type="text"
                maxLength={120}
                placeholder="e.g. Grocery shopping"
                value={form.description}
                onChange={handleChange}
                aria-invalid={!!errors.description}
                aria-describedby={errors.description ? "description-error" : undefined}
              />
              {errors.description && (
                <span className="nt-error" id="description-error">
                  {errors.description}
                </span>
              )}
            </div>
            {/* Category + counterparty */}
            <div className="nt-row">
              <div className="nt-field">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  aria-invalid={!!errors.category}
                  aria-describedby={errors.category ? "category-error" : undefined}
                >
                  <option value="">Select a category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <span className="nt-error" id="category-error">
                    {errors.category}
                  </span>
                )}
              </div>
              <div className="nt-field">
                <label htmlFor="counterparty">
                  {form.type === "debit" ? "Paid to" : "Received from"}{" "}
                  <span className="nt-optional">(optional)</span>
                </label>
                <input
                  id="counterparty"
                  name="counterparty"
                  type="text"
                  placeholder={form.type === "debit" ? "Merchant or person" : "Sender"}
                  value={form.counterparty}
                  onChange={handleChange}
                />
              </div>
            </div>
            {/* Account + method */}
            <div className="nt-row">
              <div className="nt-field">
                <label htmlFor="account">Account</label>
                <select
                  id="account"
                  name="account"
                  value={form.account}
                  onChange={handleChange}
                >
                  {ACCOUNTS.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>
              <div className="nt-field">
                <label htmlFor="method">
                  Payment method <span className="nt-optional">(optional)</span>
                </label>
                <select id="method" name="method" value={form.method} onChange={handleChange}>
                  <option value="">Not specified</option>
                  {METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {/* Fee + tags */}
            <div className="nt-row">
              <div className="nt-field">
                <label htmlFor="fee">
                  Fee <span className="nt-optional">(optional)</span>
                </label>
                <input
                  id="fee"
                  name="fee"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.fee}
                  onChange={handleChange}
                  aria-invalid={!!errors.fee}
                  aria-describedby={errors.fee ? "fee-error" : undefined}
                />
                {errors.fee && (
                  <span className="nt-error" id="fee-error">
                    {errors.fee}
                  </span>
                )}
              </div>
              <div className="nt-field">
                <label htmlFor="tags">
                  Tags <span className="nt-optional">(optional)</span>
                </label>
                <input
                  id="tags"
                  name="tags"
                  type="text"
                  placeholder="rent, family, work"
                  value={form.tags}
                  onChange={handleChange}
                />
                <span className="nt-hint">Separate tags with commas.</span>
              </div>
            </div>
            {/* Notes */}
            <div className="nt-field">
              <label htmlFor="notes">
                Notes <span className="nt-optional">(optional)</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={form.notes}
                onChange={handleChange}
              />
            </div>
            {/* Recurring */}
            <label className="nt-check">
              <input
                type="checkbox"
                name="recurring"
                checked={form.recurring}
                onChange={handleChange}
              />
              Repeats every month
            </label>
            {/* Actions */}
            <div className="nt-actions">
              <button type="submit" className="nt-btn nt-btn--primary" disabled={saving}>
                {saving ? "Saving..." : "Save transaction"}
              </button>
              <button
                type="button"
                className="nt-btn"
                disabled={saving}
                onClick={() => submit(true)}
              >
                Save and add another
              </button>
              <button
                type="button"
                className="nt-btn nt-btn--ghost"
                disabled={saving}
                onClick={() => navigate("/transactions")}
              >
                Cancel
              </button>
            </div>
          </form>
          {/* Live summary: shows how the entry will read in the table */}
          <aside className="nt-summary" aria-label="Transaction preview">
            <h2>Preview</h2>
            <p className="nt-summary-desc">{form.description.trim() || "No description yet"}</p>
            <p className={`nt-summary-amount nt-summary-amount--${form.type}`}>
              {form.type === "debit" ? "-" : "+"}
              {form.amount !== "" && !Number.isNaN(Number(form.amount))
                ? Number(form.amount).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })
                : "0.00"}
            </p>
            <dl>
              <div>
                <dt>Category</dt>
                <dd>{form.category || "Not chosen"}</dd>
              </div>
              <div>
                <dt>{form.type === "debit" ? "Paid to" : "Received from"}</dt>
                <dd>{form.counterparty.trim() || "Not set"}</dd>
              </div>
              <div>
                <dt>Account</dt>
                <dd>{form.account}</dd>
              </div>
              <div>
                <dt>Repeats</dt>
                <dd>{form.recurring ? "Monthly" : "No"}</dd>
              </div>
            </dl>
          </aside>
        </div>
  )
}

export default NewTransactionEntry
