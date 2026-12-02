import { Room, Booking } from './types';

export const CURRENT_TIME_MINUTES = 540; // 09:00 default baseline for deterministic checks

export const SAMPLE_ROOMS: readonly Readonly<Room>[] = Object.freeze(
  [
    { id: 'r1', name: 'Aurora Hall', building: 'North Wing', capacity: 40, blocked: false },
    { id: 'r2', name: 'Bethe Lab', building: 'Science Block', capacity: 24, blocked: false },
    { id: 'r3', name: 'Curie Seminar Room', building: 'Science Block', capacity: 12, blocked: false },
    { id: 'r4', name: 'Darwin Lecture Theatre', building: 'South Wing', capacity: 120, blocked: true },
    { id: 'r5', name: 'Einstein Study Lounge', building: 'Library', capacity: 30, blocked: false },
  ].map((room) => Object.freeze(room))
);

export const SAMPLE_BOOKINGS: readonly Readonly<Booking>[] = Object.freeze(
  [
    { id: 'b1', roomId: 'r1', start: 540, end: 630, bookedBy: 'CS Seminars' },
    { id: 'b2', roomId: 'r1', start: 660, end: 720, bookedBy: 'Robotics Club' },
    { id: 'b3', roomId: 'r2', start: 600, end: 690, bookedBy: 'Physics Lab Group' },
    { id: 'b4', roomId: 'r2', start: 780, end: 840, bookedBy: 'Quantum Study Group' },
    { id: 'b5', roomId: 'r3', start: 570, end: 630, bookedBy: 'Math Society' },
    { id: 'b6', roomId: 'r5', start: 720, end: 810, bookedBy: 'Reading Circle' },
    { id: 'b7', roomId: 'r1', start: 840, end: 900, bookedBy: 'AI Ethics Workshop' },
  ].map((booking) => Object.freeze(booking))
);
