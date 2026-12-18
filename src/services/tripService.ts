import api from "@/api/api";

export type DeliveryTripStatus =
  | "PLANNED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

  export type TripStopStatus =
  | "PENDING"
  | "ARRIVED"
  | "COMPLETED"
  | "FAILED"
  | "SKIPPED";

export interface TripResponse {
    tripId: string;
    agencyId: string;
    agentId: string;
    driverId: string;
    vehicleId: string;
    scheduledBy: string;
    tripDate: string; 
    status: DeliveryTripStatus;
    startedAt: string | null; 
    endedAt: string | null;
    stops: TripStopResponse[];
  }

  export interface TripStopResponse {
    tripStopId: string;
    tripId: string;
    outletId: string;
    stopSequence: number;
    plannedArrivalAt: string | null;
    actualArrivalAt: string | null;
    completedAt: string | null;
    status: TripStopStatus;
    failureReason: string | null;
  }
export const getTodayTrip = async()=>{
    const response = await api.get(
        "/api/trips/today"
    )

    return response.data;

}