import api from "@/api/api";
import { getCurrentLocation } from "../../utils/locations";

import type { components, paths } from "@/api/schema";

export type CheckInInfo = components["schemas"]["AgentDayShiftResponse"];

// Current date in YYYY-MM-DD format
const shiftDate = new Date().toLocaleDateString("en-CA", {
  timeZone: "Asia/Colombo",
});

// Current ISO-style timestamp with +05:30 offset
const time =
  new Date()
    .toLocaleString("sv-SE", {
      timeZone: "Asia/Colombo",
      hour12: false,
    })
    .replace(" ", "T") + "+05:30";

// Fetch today's shift record for the signed-in agent
export const checkAgentShift = async <CheckInInfo>() => {
  const response = await api.get("/api/agent/shifts/today");

  return response.data;
};

// Check the agent in using their current location
export const checkAgentIn = async <CheckInInfo>() => {
  const coordinates = await getCurrentLocation();
  const response = await api.post("/api/agent/shifts/check-in", {
    shiftDate,
    checkInAt: time,
    checkInLat: coordinates.latitude,
    checkInLng: coordinates.longitude,
  });
  return response.data;
};

// Check the agent out using their current location
export const checkAgentOut = async <CheckInInfo>() => {
  const coordinates = await getCurrentLocation();
  const response = await api.patch("/api/agent/shifts/check-out", {
    shiftDate,
    checkOutAt: time,
    checkOutLat: coordinates.latitude,
    checkOutLng: coordinates.longitude,
  });
  return response.data;
};
