import { AvailabilityDecision, AvailabilityRequest } from '../types';
import { minutesToLabel, overlaps } from './booking';
import { validateAvailabilityInput } from './validation';

/**
 * Pure availability calculation engine (AC3, AC4, AC5).
 * Reuses baseline overlap logic without mutating existingBookings.
 */
export function evaluateRoomAvailability(
  request: AvailabilityRequest
): AvailabilityDecision {
  const validation = validateAvailabilityInput(
    request.startTime,
    request.durationMinutes,
    request.currentTimeMinutes
  );

  if (!validation.ok) {
    return {
      available: false,
      reasonCode: validation.reasonCode,
      message: validation.message,
      interval: null,
    };
  }

  const { startMinutes, endMinutes, durationMinutes } = validation.data;
  const interval = { start: startMinutes, end: endMinutes };

  if (request.roomBlocked) {
    return {
      available: false,
      reasonCode: 'ROOM_BLOCKED',
      message: `${request.roomName} is currently blocked and unavailable for booking.`,
      interval,
    };
  }

  const roomBookings = request.existingBookings.filter(
    (b) => b.roomId === request.roomId
  );

  for (const booking of roomBookings) {
    if (overlaps(startMinutes, endMinutes, booking.start, booking.end)) {
      return {
        available: false,
        reasonCode: 'OVERLAPPING_BOOKING',
        message: `Unavailable: ${minutesToLabel(startMinutes)}–${minutesToLabel(endMinutes)} overlaps with existing booking "${booking.bookedBy}" (${minutesToLabel(booking.start)}–${minutesToLabel(booking.end)}).`,
        interval,
      };
    }
  }

  return {
    available: true,
    reasonCode: 'AVAILABLE',
    message: `${request.roomName} is available from ${minutesToLabel(startMinutes)} to ${minutesToLabel(endMinutes)} (${durationMinutes} min).`,
    interval,
  };
}
