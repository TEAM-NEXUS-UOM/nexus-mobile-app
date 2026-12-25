import api from "@/api/api";

import type { components, paths } from "@/api/schema";

export type DeliveryTripStatus =
  "PLANNED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export type TripStopStatus =
  "PENDING" | "ARRIVED" | "COMPLETED" | "FAILED" | "SKIPPED";

import { getCurrentLocation } from "../../utils/locations";


export type TripResponse = components["schemas"]["TripDetailResponse"];

export type TripStopResponse = components["schemas"]["TripStopDetailResponse"];


export type stopItem = components["schemas"]["TripItemResponse"];


// export interface TripResponse {
//   tripId: string;
//   agencyId: string;
//   agentId: string;
//   scheduledBy: string;
//   tripDate: string;
//   status: string;
//   startedAt: string;
//   endedAt: string;
//   driver: Driver;
//   vehicle: Vehicle;
//   stops: TripStopResponse[];
// }

// export interface Driver {
//   driverId: string;
//   fullName: string;
//   contactNumber: string;
//   licenceNumber: string;
// }

// export interface Vehicle {
//   vehicleId: string;
//   registrationNumber: string;
//   vehicleType: string;
//   maxLoadKg: number;
//   operationalStatus: string;
// }

// export interface TripStopResponse {
//   tripStopId: string;
//   tripId: string;
//   outletId: string;
//   outletCode: string;
//   outletName: string;
//   ownerName: string;
//   contactNumber: string;
//   address: string;
//   latitude: number;
//   longitude: number;
//   stopSequence: number;
//   plannedArrivalAt: string;
//   actualArrivalAt: string;
//   completedAt: string;
//   status: string;
//   failureReason: string | null;
// }
export const getTodayTrip = async () => {
  const response = await api.get("/api/trips/today");

  return response.data;
};

export const getTripDetailsByID = async (tripID: string) => {
  const url = `/api/trips/${tripID}`;
  const response = await api.get(url);

  return response.data;
};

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

export const updateTripStatus = async (tripID: string, status: string) => {
  const response = await api.patch(`/api/trips/${tripID}/status`, {
    status: status,
  });

  return response.data;
};

export const getSkippedStops = async (tripID: string) => {
  const response = await api.get(`api/trips/${tripID}/stops/skipped`);

  return response.data;
};

export const reportIssue = async (
  tripID: string,
  issueType: string,
  tripStopId: string | null,
  description: string
) => {
  const coordinates = await getCurrentLocation();
  const response = await api.post(`/api/trips/${tripID}/issues`, {
    issueType:issueType,
    tripStopId:tripStopId,
    description:description,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
  });

  return response.data;
};
