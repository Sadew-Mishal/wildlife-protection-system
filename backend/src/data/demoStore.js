export const demoStore = {
  reports: [
    { _id: "demo-r1", title: "Possible illegal tree cutting", category: "Deforestation", description: "Freshly cut trees reported near the forest boundary.", location: { name: "Sinharaja buffer zone", latitude: 6.416, longitude: 80.5 }, reporterName: "Community member", isAnonymous: true, status: "Pending", createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString() },
    { _id: "demo-r2", title: "Wildlife in distress", category: "Wildlife Threat", description: "An injured animal was seen near the access road.", location: { name: "Udawalawe area", latitude: 6.437, longitude: 80.888 }, reporterName: "Field visitor", isAnonymous: false, status: "In Progress", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString() },
    { _id: "demo-r3", title: "Smoke seen near woodland", category: "Forest Fire", description: "A small plume of smoke was seen from a nearby road.", location: { name: "Monaragala district", latitude: 6.872, longitude: 81.35 }, reporterName: "Anonymous", isAnonymous: true, status: "Resolved", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 19).toISOString() }
  ],
  readings: [
    { _id: "demo-s1", deviceId: "WATER-001", locationName: "Forest Lake A", ph: 7.1, turbidity: 3.2, tds: 245, temperature: 27.4, status: "Normal", recordedAt: new Date().toISOString() },
    { _id: "demo-s2", deviceId: "WATER-002", locationName: "River Point B", ph: 6.4, turbidity: 8.6, tds: 310, temperature: 28.1, status: "Check", recordedAt: new Date(Date.now() - 1000 * 60 * 12).toISOString() }
  ],
  alerts: [
    { _id: "demo-a1", type: "Water quality", title: "Turbidity reading needs review", message: "River Point B reported a higher-than-configured turbidity reading.", severity: "Medium", status: "Open", createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString() },
    { _id: "demo-a2", type: "Incident report", title: "New forest incident submitted", message: "A new report is waiting for officer review.", severity: "Low", status: "Open", createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString() }
  ],
  satelliteEvents: [
    { _id: "demo-f1", source: "DEMO DATA", eventType: "Thermal anomaly", locationName: "Monaragala district", latitude: 6.872, longitude: 81.35, confidence: "Demo", detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), status: "Review required" },
    { _id: "demo-f2", source: "DEMO DATA", eventType: "Vegetation change", locationName: "Forest edge sample area", latitude: 6.55, longitude: 80.95, confidence: "Demo", detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(), status: "Unverified" }
  ],
  chats: []
};
