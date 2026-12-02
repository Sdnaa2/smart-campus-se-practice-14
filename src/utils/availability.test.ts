import { describe, it, expect } from 'vitest';
import { CURRENT_TIME_MINUTES, SAMPLE_BOOKINGS, SAMPLE_ROOMS } from '../data';
import { evaluateRoomAvailability } from './availability';

const AURORA = SAMPLE_ROOMS.find((r) => r.id === 'r1')!;
const AURORA_BOOKINGS = Object.freeze(
  SAMPLE_BOOKINGS.filter((b) => b.roomId === AURORA.id)
);

describe('Practice #12/#13 Shared Contract — Identical Tests T1–T8', () => {
  it('T1: valid free interval (12:30, 60 min, open) -> Available', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: 60,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(true);
    expect(res.reasonCode).toBe('AVAILABLE');
    expect(res.message).toContain('12:30');
    expect(res.message).toContain('13:30');
  });

  it('T2: overlap with existing booking (11:30, 60 min overlaps Robotics Club 11:00–12:00) -> Unavailable', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '11:30',
      durationMinutes: 60,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('OVERLAPPING_BOOKING');
    expect(res.message).toContain('Robotics Club');
  });

  it('T3: blocked room (12:30, 60 min, blocked=true) -> Unavailable', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: true,
      startTime: '12:30',
      durationMinutes: 60,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('ROOM_BLOCKED');
    expect(res.message.toLowerCase()).toContain('blocked');
  });

  it('T4: duration = 0 -> validation error (INVALID_DURATION)', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: 0,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_DURATION');
    expect(res.message).toContain('greater than 0');
  });

  it('T5: duration = 121 minutes -> validation error (INVALID_DURATION)', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: 121,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_DURATION');
    expect(res.message).toContain('120');
  });

  it('T6: past start time (08:30 before 09:00 reference) -> validation error (PAST_START_TIME)', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '08:30',
      durationMinutes: 30,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('PAST_START_TIME');
    expect(res.message).toContain('future');
  });

  it('T7: adjacent non-overlapping interval (12:00, 60 min touching 11:00–12:00) -> Available', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:00',
      durationMinutes: 60,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(true);
    expect(res.reasonCode).toBe('AVAILABLE');
  });

  it('T8: booking data remains completely unchanged after executing T1–T7', () => {
    const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);

    const cases = [
      { startTime: '12:30', durationMinutes: 60, roomBlocked: false },
      { startTime: '11:30', durationMinutes: 60, roomBlocked: false },
      { startTime: '12:30', durationMinutes: 60, roomBlocked: true },
      { startTime: '12:30', durationMinutes: 0, roomBlocked: false },
      { startTime: '12:30', durationMinutes: 121, roomBlocked: false },
      { startTime: '08:30', durationMinutes: 30, roomBlocked: false },
      { startTime: '12:00', durationMinutes: 60, roomBlocked: false },
    ];

    for (const c of cases) {
      evaluateRoomAvailability({
        roomId: AURORA.id,
        roomName: AURORA.name,
        roomBlocked: c.roomBlocked,
        startTime: c.startTime,
        durationMinutes: c.durationMinutes,
        currentTimeMinutes: CURRENT_TIME_MINUTES,
        existingBookings: AURORA_BOOKINGS,
      });
    }

    expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
    expect(AURORA_BOOKINGS).toHaveLength(3);
  });

  it('AC6 & Security (XSS/Injection hygiene): rejects malformed or script-like input without reflecting raw payload', () => {
    const xssPayload = '<script>alert(1)</script>';
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: xssPayload,
      durationMinutes: 60,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_INPUT');
    expect(res.message).not.toContain('<script>');
  });

  it('AC6: rejects boundary crossing past 24:00 (23:30 + 60 min)', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '23:30',
      durationMinutes: 60,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('DAY_BOUNDARY_EXCEEDED');
  });
});

describe('Issue #1 & #2 Regression Suite — Duration Boundaries (0, 120, 121 min) & AC Integrity', () => {
  it('duration = 0 min is rejected with INVALID_DURATION and null interval without mutating bookings', () => {
    const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: 0,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_DURATION');
    expect(res.interval).toBeNull();
    expect(res.message).toBe('Duration (0 min) must be greater than 0 minutes.');
    expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
  });

  it('duration = 120 min (exact upper boundary, 12:00–14:00 touching adjacent bookings) is Available', () => {
    const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:00',
      durationMinutes: 120,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(true);
    expect(res.reasonCode).toBe('AVAILABLE');
    expect(res.interval).toEqual({ start: 720, end: 840 });
    expect(res.message).toBe('Aurora Hall is available from 12:00 to 14:00 (120 min).');
    expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
  });

  it('duration = 121 min returns the improved actionable validation message (Issue #1 & #2)', () => {
    const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: 121,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_DURATION');
    expect(res.interval).toBeNull();
    expect(res.message).toBe(
      'Invalid duration (121 min): maximum booking length is 120 minutes (2 hours). Please enter a whole number between 1 and 120 minutes.'
    );
    expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
  });

  it('string duration "121" from UI form input produces the exact same improved validation message', () => {
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: '121',
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_DURATION');
    expect(res.interval).toBeNull();
    expect(res.message).toBe(
      'Invalid duration (121 min): maximum booking length is 120 minutes (2 hours). Please enter a whole number between 1 and 120 minutes.'
    );
  });

  it('string duration "120" from UI form input is accepted at exact upper boundary (Reviewer #2 feedback)', () => {
    const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:00',
      durationMinutes: '120',
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(true);
    expect(res.reasonCode).toBe('AVAILABLE');
    expect(res.interval).toEqual({ start: 720, end: 840 });
    expect(res.message).toBe('Aurora Hall is available from 12:00 to 14:00 (120 min).');
    expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
  });

  it('string duration "0" from UI form input is rejected consistently with numeric 0 (Reviewer #2 feedback)', () => {
    const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);
    const res = evaluateRoomAvailability({
      roomId: AURORA.id,
      roomName: AURORA.name,
      roomBlocked: false,
      startTime: '12:30',
      durationMinutes: '0',
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: AURORA_BOOKINGS,
    });

    expect(res.available).toBe(false);
    expect(res.reasonCode).toBe('INVALID_DURATION');
    expect(res.interval).toBeNull();
    expect(res.message).toBe('Duration (0 min) must be greater than 0 minutes.');
    expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
  });
});
