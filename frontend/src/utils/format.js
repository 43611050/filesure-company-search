export function formatINRCompact(amount) {
  if (amount == null || isNaN(amount)) return "—";
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function formatINRExact(amount) {
  if (amount == null || isNaN(amount)) return "—";
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getStatusStyle(status) {
  switch (status) {
    case "Active":
      return "bg-emerald-50 text-emerald-700 ring-emerald-600/20";
    case "Amalgamated":
      return "bg-blue-50 text-blue-700 ring-blue-600/20";
    case "Strike Off":
      return "bg-rose-50 text-rose-700 ring-rose-600/20";
    case "Under Liquidation":
      return "bg-amber-50 text-amber-700 ring-amber-600/20";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-600/20";
  }
}
