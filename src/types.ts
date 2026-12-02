export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
}

export interface Booking {
  id: string;
  roomId: string;
  start: number;
  end: number;
  bookedBy: string;
}

export interface ValidationResult {
  ok: boolean;
  reasons: string[];
}

export type ReasonCode =
  | 'AVAILABLE'
  | 'ROOM_BLOCKED'
  | 'OVERLAPPING_BOOKING'
  | 'PAST_START_TIME'
  | 'INVALID_DURATION'
  | 'DAY_BOUNDARY_EXCEEDED'
  | 'INVALID_INPUT';

export interface AvailabilityRequest {
  roomName: string;
  roomId: string;
  roomBlocked: boolean;
  startTime: string;
  durationMinutes: number | string;
  currentTimeMinutes: number;
  existingBookings: readonly Booking[];
}

export interface AvailabilityDecision {
  available: boolean;
  reasonCode: ReasonCode;
  message: string;
  interval: { start: number; end: number } | null;
}

export const MINUTES_PER_DAY = 1440;
export const MIN_DURATION_MINUTES = 1;
export const MAX_DURATION_MINUTES = 120;
