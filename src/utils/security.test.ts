import { describe, it, expect } from 'vitest';
import { CURRENT_TIME_MINUTES, SAMPLE_BOOKINGS, SAMPLE_ROOMS } from '../data';
import { evaluateRoomAvailability } from './availability';

const AURORA = SAMPLE_ROOMS[0];
const AURORA_BOOKINGS = Object.freeze(
  SAMPLE_BOOKINGS.filter((b) => b.roomId === AURORA.id)
);

describe('Task #07 Security Checks (Lecture #12 — Input Hygiene, XSS/SQLi & Immutability)', () => {
  const maliciousPayloads: Array<{
    label: string;
    startTime: string;
    durationMinutes: string;
    expectedCode: 'INVALID_INPUT' | 'INVALID_DURATION';
  }> = [
    {
      label: 'XSS <script> tag in startTime',
      startTime: '<script>alert(1)</script>',
      durationMinutes: '60',
      expectedCode: 'INVALID_INPUT',
    },
    {
      label: 'XSS img onerror attribute breakout in startTime',
      startTime: '"><img src=x onerror=alert(1)>',
      durationMinutes: '60',
      expectedCode: 'INVALID_INPUT',
    },
    {
      label: 'XSS javascript: URI in startTime',
      startTime: 'javascript:alert(1)',
      durationMinutes: '60',
      expectedCode: 'INVALID_INPUT',
    },
    {
      label: 'XSS <script> tag in durationMinutes',
      startTime: '12:30',
      durationMinutes: '<script>alert(1)</script>',
      expectedCode: 'INVALID_DURATION',
    },
    {
      label: 'SQLi tautology string in startTime',
      startTime: "' OR '1'='1",
      durationMinutes: '60',
      expectedCode: 'INVALID_INPUT',
    },
    {
      label: 'SQLi DROP TABLE string in durationMinutes',
      startTime: '12:30',
      durationMinutes: '60; DROP TABLE bookings;--',
      expectedCode: 'INVALID_DURATION',
    },
    {
      label: 'Prototype pollution keys (__proto__ / constructor)',
      startTime: '__proto__',
      durationMinutes: 'constructor',
      expectedCode: 'INVALID_INPUT',
    },
    {
      label: 'Numeric overflow (1e309 -> Infinity)',
      startTime: '12:30',
      durationMinutes: '1e309',
      expectedCode: 'INVALID_DURATION',
    },
    {
      label: 'Negative duration (-60)',
      startTime: '12:30',
      durationMinutes: '-60',
      expectedCode: 'INVALID_DURATION',
    },
    {
      label: 'Non-integer float duration (30.5)',
      startTime: '12:30',
      durationMinutes: '30.5',
      expectedCode: 'INVALID_DURATION',
    },
    {
      label: 'Oversized 10,000-character input string',
      startTime: 'A'.repeat(10000),
      durationMinutes: '60',
      expectedCode: 'INVALID_INPUT',
    },
  ];

  it.each(maliciousPayloads)(
    'safely rejects $label without reflecting payload or mutating bookings',
    ({ startTime, durationMinutes, expectedCode }) => {
      const snapshotBefore = JSON.stringify(AURORA_BOOKINGS);

      const res = evaluateRoomAvailability({
        roomId: AURORA.id,
        roomName: AURORA.name,
        roomBlocked: false,
        startTime,
        durationMinutes,
        currentTimeMinutes: CURRENT_TIME_MINUTES,
        existingBookings: AURORA_BOOKINGS,
      });

      expect(res.available).toBe(false);
      expect(res.reasonCode).toBe(expectedCode);
      expect(res.interval).toBeNull();
      expect(res.message).not.toContain('<script');
      expect(res.message).not.toContain('onerror');
      expect(res.message).not.toContain('DROP TABLE');
      expect(res.message).not.toContain('__proto__');
      expect(JSON.stringify(AURORA_BOOKINGS)).toBe(snapshotBefore);
    }
  );
});
