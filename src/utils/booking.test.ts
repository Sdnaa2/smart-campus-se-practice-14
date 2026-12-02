import { describe, it, expect } from 'vitest';
import { checkAvailability, normalizeBookingInterval } from './booking';
import { SAMPLE_BOOKINGS, SAMPLE_ROOMS } from '../data';

const aurora = SAMPLE_ROOMS.find((r) => r.id === 'r1')!;
const darwinBlocked = SAMPLE_ROOMS.find((r) => r.id === 'r4')!;

describe('normalizeBookingInterval', () => {
  it('accepts numeric {start, end} shape', () => {
    expect(normalizeBookingInterval({ start: 600, end: 660 })).toEqual({ start: 600, end: 660 });
  });

  it('accepts string {startTime, endTime} shape', () => {
    expect(normalizeBookingInterval({ startTime: '10:00', endTime: '11:00' })).toEqual({
      start: 600,
      end: 660,
    });
  });

  it('rejects malformed time strings', () => {
    expect(normalizeBookingInterval({ startTime: 'invalid', endTime: '11:00' })).toBeNull();
  });

  it('rejects missing fields', () => {
    expect(normalizeBookingInterval({ start: 600 })).toBeNull();
    expect(normalizeBookingInterval({})).toBeNull();
  });

  it('R-01 mitigation: rejects out-of-range clock minutes and hours (10:75, 25:00, -01:30)', () => {
    expect(normalizeBookingInterval({ startTime: '10:75', endTime: '11:30' })).toBeNull();
    expect(normalizeBookingInterval({ startTime: '25:00', endTime: '26:00' })).toBeNull();
    expect(normalizeBookingInterval({ startTime: '-01:30', endTime: '10:00' })).toBeNull();
  });

  it('R-01 mitigation: rejects non-finite or non-integer numeric inputs (NaN, Infinity, floats)', () => {
    expect(normalizeBookingInterval({ start: Number.NaN, end: 660 })).toBeNull();
    expect(normalizeBookingInterval({ start: 600, end: Number.POSITIVE_INFINITY })).toBeNull();
    expect(normalizeBookingInterval({ start: 600.5, end: 660 })).toBeNull();
  });
});

describe('Smart Campus Room Availability – AC regression', () => {
  const now = 540; // 09:00

  it('AC1: returns a ValidationResult without mutating fixtures', () => {
    const res = checkAvailability(aurora, 720, 780, now, SAMPLE_BOOKINGS);
    expect(res).toEqual({ ok: true, reasons: [] });
  });

  it('AC2: allows 120m (720–840) and rejects 121m (720–841)', () => {
    expect(checkAvailability(aurora, 720, 840, now, SAMPLE_BOOKINGS).ok).toBe(true);
    expect(checkAvailability(aurora, 720, 841, now, SAMPLE_BOOKINGS).ok).toBe(false);
  });

  it('AC3: rejects blocked room (Darwin Lecture Theatre)', () => {
    const res = checkAvailability(darwinBlocked, 720, 780, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
    expect(res.reasons.some((r) => r.toLowerCase().includes('blocked'))).toBe(true);
  });

  it('AC4: allows touching at end of existing booking (660–720)', () => {
    const res = checkAvailability(aurora, 720, 780, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(true);
  });

  it('AC4: allows touching at start of existing booking (510–540)', () => {
    const res = checkAvailability(aurora, 510, 540, 480, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(true);
  });

  it('AC4: rejects overlapping interval (600–650 overlaps b1 540–630)', () => {
    const res = checkAvailability(aurora, 600, 650, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
    expect(res.reasons.some((r) => r.includes('Overlaps'))).toBe(true);
  });

  it('AC5: checkAvailability does not mutate the bookings array', () => {
    const snapshot = JSON.parse(JSON.stringify(SAMPLE_BOOKINGS));
    checkAvailability(aurora, 720, 780, now, SAMPLE_BOOKINGS);
    expect(SAMPLE_BOOKINGS).toEqual(snapshot);
  });

  it('rejects start time in the past (start == currentTime)', () => {
    const res = checkAvailability(aurora, 540, 600, 540, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('rejects start time before currentTime', () => {
    const res = checkAvailability(aurora, 500, 530, 540, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('rejects reversed interval (start >= end)', () => {
    const res = checkAvailability(aurora, 780, 720, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('rejects zero-length interval (start == end)', () => {
    const res = checkAvailability(aurora, 720, 720, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('rejects 121-minute booking (720–841)', () => {
    const res = checkAvailability(aurora, 720, 841, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('rejects blocked room regardless of valid interval', () => {
    const res = checkAvailability(darwinBlocked, 600, 660, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('rejects booking that overlaps an existing booking', () => {
    const res = checkAvailability(aurora, 680, 740, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
  });

  it('allows booking touching the start of an existing booking (510–540)', () => {
    const res = checkAvailability(aurora, 510, 540, 480, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(true);
  });

  it('allows booking touching the end of an existing booking (630–700)', () => {
    const res = checkAvailability(aurora, 630, 660, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(true);
  });

  it('does not mutate fixtures across multiple checks', () => {
    const snapshot = JSON.parse(JSON.stringify(SAMPLE_BOOKINGS));
    checkAvailability(aurora, 600, 650, now, SAMPLE_BOOKINGS);
    checkAvailability(darwinBlocked, 720, 780, now, SAMPLE_BOOKINGS);
    checkAvailability(aurora, 720, 780, now, SAMPLE_BOOKINGS);
    expect(SAMPLE_BOOKINGS).toEqual(snapshot);
  });

  it('AC6: rejects null room with a helpful message', () => {
    const res = checkAvailability(null, 720, 780, now, SAMPLE_BOOKINGS);
    expect(res.ok).toBe(false);
    expect(res.reasons).toContain('Please select a room.');
  });

  it('R-01 mitigation: rejects NaN start, end, or currentTime instead of bypassing guards', () => {
    expect(checkAvailability(aurora, Number.NaN, 780, now, SAMPLE_BOOKINGS).ok).toBe(false);
    expect(checkAvailability(aurora, 720, Number.NaN, now, SAMPLE_BOOKINGS).ok).toBe(false);
    expect(checkAvailability(aurora, 720, 780, Number.NaN, SAMPLE_BOOKINGS).ok).toBe(false);
  });

  it('R-01 mitigation: rejects non-integer or infinite minute parameters', () => {
    expect(checkAvailability(aurora, 720.5, 780, now, SAMPLE_BOOKINGS).ok).toBe(false);
    expect(
      checkAvailability(aurora, 720, Number.POSITIVE_INFINITY, now, SAMPLE_BOOKINGS).ok
    ).toBe(false);
  });

  it('R-03 mitigation: SAMPLE_ROOMS and SAMPLE_BOOKINGS are deep-frozen at runtime (AC5)', () => {
    expect(Object.isFrozen(SAMPLE_ROOMS)).toBe(true);
    expect(Object.isFrozen(SAMPLE_BOOKINGS)).toBe(true);
    expect(SAMPLE_ROOMS.every((r) => Object.isFrozen(r))).toBe(true);
    expect(SAMPLE_BOOKINGS.every((b) => Object.isFrozen(b))).toBe(true);
  });

  it('R-03 mitigation: attempting to mutate a frozen booking fixture throws TypeError', () => {
    expect(() => {
      (SAMPLE_BOOKINGS[0] as { start: number }).start = 0;
    }).toThrow();
  });

  it('R-04 privacy check: booking fixtures contain only fictional group names and no email/PII patterns', () => {
    const emailPattern = /@/;
    expect(SAMPLE_BOOKINGS.every((b) => !emailPattern.test(b.bookedBy))).toBe(true);
  });
});
