import api from "@/api/api";
import { getCurrentLocation } from "../../utils/locations";


import type { components, paths } from "@/api/schema";

export type CheckInInfo = components["schemas"]["AgentDayShiftResponse"];


// export interface CheckInInfo {
//   shiftId: string;
//   agentId: string;
//   shiftDate: string;
//   checkInAt: string;
//   checkOutAt: string | null;
//   checkInLat: number;
//   checkInLng: number;
//   checkOutLat: number | null;
//   checkOutLng: number | null;
// }
const shiftDate = new Date().toLocaleDateString("en-CA", {
  timeZone: "Asia/Colombo",
});

const time =
  new Date()
    .toLocaleString("sv-SE", {
      timeZone: "Asia/Colombo",
      hour12: false,
    })
    .replace(" ", "T") + "+05:30";

export const checkAgentShift = async <CheckInInfo>() => {
  const response = await api.get("/api/agent/shifts/today");

  return response.data;
};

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
