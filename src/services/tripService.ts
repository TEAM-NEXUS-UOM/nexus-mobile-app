import api from "@/api/api";

import type { components, paths } from "@/api/schema";

import { getCurrentLocation } from "../../utils/locations";

// API schema types and status unions for trips and stops
export type TripResponse = components["schemas"]["TripDetailResponse"];
export type TripStopResponse = components["schemas"]["TripStopDetailResponse"];
export type StopItem = components["schemas"]["TripItemResponse"];
export type CompletedTripSummaryResponse = components["schemas"]["CompletedTripSummaryResponse"];


export type DeliveryTripStatus =
  "PLANNED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type TripStopStatus =
  "PENDING" | "ARRIVED" | "COMPLETED" | "FAILED" | "SKIPPED";

// Fetch all trips assigned to the agent for today
export const getTodayTrip = async () => {
  const response = await api.get("/api/trips/today");

  return response.data;
};

// Fetch full details for a specific trip by ID
export const getTripDetailsByID = async (tripID: string) => {
  const url = `/api/trips/${tripID}`;
  const response = await api.get(url);

  return response.data;
};

// Update the status of a specific stop within a trip
export const updateTripStopStatus = async (
  tripID: string,
  stopID: string,
  status: string,
  failureReason: string | null
) => {
  const response = await api.patch(
    `/api/trips/${tripID}/stops/${stopID}/status`,
    {
      status: status,
      failureReason: failureReason,
    }
  );

  return response.data;
};

// Update the overall status of a trip
export const updateTripStatus = async (tripID: string, status: string) => {
  const response = await api.patch(`/api/trips/${tripID}/status`, {
    status: status,
  });

  return response.data;
};

// Fetch skipped stops for a given trip
export const getSkippedStops = async (tripID: string) => {
  const response = await api.get(`api/trips/${tripID}/stops/skipped`);

  return response.data;
};

// Report a trip or stop issue with the agent's current location
export const reportIssue = async (
  tripID: string,
  issueType: string,
  tripStopId: string | null,
  description: string
) => {
  const coordinates = await getCurrentLocation();
  const response = await api.post(`/api/trips/${tripID}/issues`, {
    issueType: issueType,
    tripStopId: tripStopId,
    description: description,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
  });

  return response.data;
};


export const CompletedTripSummary = async (
) => {

  const response = await api.get(`/api/trips/completed`);

  return response.data;
};