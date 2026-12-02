import {
  Booking,
  MAX_DURATION_MINUTES,
  MINUTES_PER_DAY,
  Room,
  ValidationResult,
} from '../types';

const STRICT_TIME_PATTERN = /^(\d{2}):(\d{2})$/;

export function minutesToLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function timeToMinutes(value: string): number | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  const match = STRICT_TIME_PATTERN.exec(trimmed);
  if (!match) return null;

  const h = Number(match[1]);
  const m = Number(match[2]);
  if (!Number.isInteger(h) || !Number.isInteger(m)) return null;
  if (h === 24 && m === 0) return MINUTES_PER_DAY;
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;

  return h * 60 + m;
}

export function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
  return aStart < bEnd && aEnd > bStart;
}

export interface IntervalInput {
  start?: number;
  end?: number;
  startTime?: string;
  endTime?: string;
}

export function normalizeBookingInterval(
  input: IntervalInput
): { start: number; end: number } | null {
  if (!input || typeof input !== 'object') return null;

  if (typeof input.start === 'number' && typeof input.end === 'number') {
    if (
      !Number.isFinite(input.start) ||
      !Number.isFinite(input.end) ||
      !Number.isInteger(input.start) ||
      !Number.isInteger(input.end)
    ) {
      return null;
    }
    return { start: input.start, end: input.end };
  }

  if (typeof input.startTime === 'string' && typeof input.endTime === 'string') {
    const start = timeToMinutes(input.startTime);
    const end = timeToMinutes(input.endTime);
    if (start === null || end === null) return null;
    return { start, end };
  }

  return null;
}

export function checkAvailability(
  room: Room | null,
  start: number,
  end: number,
  currentTime: number,
  existingBookings: readonly Booking[]
): ValidationResult {
  const reasons: string[] = [];

  if (!room) {
    return { ok: false, reasons: ['Please select a room.'] };
  }

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isFinite(currentTime) ||
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    !Number.isInteger(currentTime)
  ) {
    return {
      ok: false,
      reasons: ['Booking start, end, and current times must be valid finite integer minutes.'],
    };
  }

  if (room.blocked) {
    reasons.push(`Room "${room.name}" is currently blocked and unavailable for booking.`);
  }

  if (start < 0 || end > MINUTES_PER_DAY) {
    reasons.push('Booking times must fall within the 00:00–24:00 day boundary.');
  }

  if (start >= end) {
    reasons.push('End time must be strictly after start time.');
  } else {
    if (start <= currentTime) {
      reasons.push(
        `Start time (${minutesToLabel(start)}) must be in the future (after ${minutesToLabel(currentTime)}).`
      );
    }

    if (end - start > MAX_DURATION_MINUTES) {
      reasons.push(`Booking duration (${end - start} min) exceeds the ${MAX_DURATION_MINUTES}-minute maximum.`);
    }
  }

  const roomBookings = existingBookings.filter((b) => b.roomId === room.id);
  for (const b of roomBookings) {
    if (overlaps(start, end, b.start, b.end)) {
      reasons.push(
        `Overlaps with existing booking (${minutesToLabel(b.start)}–${minutesToLabel(b.end)}, ${b.bookedBy}).`
      );
    }
  }

  return {
    ok: reasons.length === 0,
    reasons,
  };
}
