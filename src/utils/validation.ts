import {
  MAX_DURATION_MINUTES,
  MIN_DURATION_MINUTES,
  MINUTES_PER_DAY,
  ReasonCode,
} from '../types';
import { minutesToLabel, timeToMinutes } from './booking';

export interface ValidatedScheduleInput {
  startMinutes: number;
  endMinutes: number;
  durationMinutes: number;
}

export type InputValidationOutcome =
  | { ok: true; data: ValidatedScheduleInput }
  | { ok: false; reasonCode: ReasonCode; message: string };

/**
 * Pure input-validation module (AC1, AC2, AC6).
 * Strictly parses HH:MM start time and integer duration (1..120 min) without
 * executing or reflecting raw input as HTML.
 */
export function validateAvailabilityInput(
  startTimeRaw: string,
  durationRaw: number | string,
  currentTimeMinutes: number
): InputValidationOutcome {
  if (
    typeof currentTimeMinutes !== 'number' ||
    !Number.isFinite(currentTimeMinutes) ||
    !Number.isInteger(currentTimeMinutes)
  ) {
    return {
      ok: false,
      reasonCode: 'INVALID_INPUT',
      message: 'System reference time must be a valid integer minute value.',
    };
  }

  if (typeof startTimeRaw !== 'string' || startTimeRaw.trim().length === 0) {
    return {
      ok: false,
      reasonCode: 'INVALID_INPUT',
      message: 'Please enter a start time in 24-hour HH:MM format (for example, 12:30).',
    };
  }

  const startMinutes = timeToMinutes(startTimeRaw);
  if (startMinutes === null) {
    return {
      ok: false,
      reasonCode: 'INVALID_INPUT',
      message: 'Invalid start time format. Use strict 24-hour HH:MM between 00:00 and 23:59.',
    };
  }

  const parsedDuration =
    typeof durationRaw === 'number'
      ? durationRaw
      : typeof durationRaw === 'string' && durationRaw.trim() !== ''
      ? Number(durationRaw.trim())
      : Number.NaN;

  if (!Number.isFinite(parsedDuration) || !Number.isInteger(parsedDuration)) {
    return {
      ok: false,
      reasonCode: 'INVALID_DURATION',
      message: 'Duration must be a whole number of minutes between 1 and 120.',
    };
  }

  if (parsedDuration < MIN_DURATION_MINUTES) {
    return {
      ok: false,
      reasonCode: 'INVALID_DURATION',
      message: `Duration (${parsedDuration} min) must be greater than 0 minutes.`,
    };
  }

  if (parsedDuration > MAX_DURATION_MINUTES) {
    return {
      ok: false,
      reasonCode: 'INVALID_DURATION',
      message: `Invalid duration (${parsedDuration} min): maximum booking length is ${MAX_DURATION_MINUTES} minutes (2 hours). Please enter a whole number between ${MIN_DURATION_MINUTES} and ${MAX_DURATION_MINUTES} minutes.`,
    };
  }

  if (startMinutes <= currentTimeMinutes) {
    return {
      ok: false,
      reasonCode: 'PAST_START_TIME',
      message: `Start time (${minutesToLabel(startMinutes)}) must be in the future (after ${minutesToLabel(currentTimeMinutes)}).`,
    };
  }

  const endMinutes = startMinutes + parsedDuration;
  if (endMinutes > MINUTES_PER_DAY) {
    return {
      ok: false,
      reasonCode: 'DAY_BOUNDARY_EXCEEDED',
      message: `Selected interval extends past 24:00. Choose an earlier start time or shorter duration.`,
    };
  }

  return {
    ok: true,
    data: {
      startMinutes,
      endMinutes,
      durationMinutes: parsedDuration,
    },
  };
}
