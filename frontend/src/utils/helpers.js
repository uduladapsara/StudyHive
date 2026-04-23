export const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString();
};

export const getStatusBadgeClass = (status = "") => {
  const value = status.toLowerCase();
  if (["paid", "present", "active"].includes(value)) return "badge badge-success";
  if (["partial", "late"].includes(value)) return "badge badge-warning";
  if (["unpaid", "absent", "inactive"].includes(value)) return "badge badge-danger";
  return "badge badge-info";
};