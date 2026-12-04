const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

export const api = {
  health: () => request("/health"),
  stats: () => request("/dashboard/stats"),
  reports: (query = "") => request(`/reports${query}`),
  createReport: (body) => request("/reports", { method: "POST", body: JSON.stringify(body) }),
  updateReportStatus: (id, status) => request(`/reports/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  readings: () => request("/iot/readings"),
  createReading: (body) => request("/iot/readings", { method: "POST", body: JSON.stringify(body) }),
  alerts: () => request("/alerts"),
  satelliteEvents: () => request("/satellite/events"),
  chat: (message, sessionId) => request("/chatbot", { method: "POST", body: JSON.stringify({ message, sessionId }) })
};
