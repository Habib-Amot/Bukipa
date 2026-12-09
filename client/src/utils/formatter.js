function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}


function formatAmount(row) {
  if (typeof row.amount !== "number" || Number.isNaN(row.amount)) return "-";
  const value = row.amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${row.type === "credit" ? "+" : "-"}${value}`;
}

export { formatSize, formatAmount }