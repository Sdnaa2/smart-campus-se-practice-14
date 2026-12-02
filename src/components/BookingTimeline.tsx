import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Booking, MINUTES_PER_DAY, Room } from '../types';
import { minutesToLabel } from '../utils/booking';

interface BookingTimelineProps {
  room: Room;
  bookings: readonly Booking[];
  candidate: { start: number; end: number } | null;
  isAvailable: boolean | null;
}

export const BookingTimeline: React.FC<BookingTimelineProps> = ({
  room,
  bookings,
  candidate,
  isAvailable,
}) => {
  const roomBookings = bookings.filter((b) => b.roomId === room.id);

  const clampPct = (minutes: number) =>
    Math.max(0, Math.min(100, (minutes / MINUTES_PER_DAY) * 100));

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="font-semibold text-slate-900 text-sm">
          Existing Bookings — {room.name}
        </h3>
        <span
          data-testid="bookings-count-badge"
          className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
          Read-Only ({roomBookings.length} fixed)
        </span>
      </div>

      <div className="relative h-8 w-full rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
        {roomBookings.map((b) => {
          const left = clampPct(b.start);
          const width = Math.max(1.5, clampPct(b.end) - left);
          return (
            <div
              key={b.id}
              style={{ left: `${left}%`, width: `${width}%` }}
              title={`${minutesToLabel(b.start)}–${minutesToLabel(b.end)} (${b.bookedBy})`}
              className="absolute top-0 bottom-0 bg-slate-400/85 border-x border-white"
            />
          );
        })}
        {candidate && candidate.end > candidate.start && (
          <div
            style={{
              left: `${clampPct(candidate.start)}%`,
              width: `${Math.max(1.5, clampPct(candidate.end) - clampPct(candidate.start))}%`,
            }}
            className={`absolute top-1 bottom-1 rounded ${
              isAvailable ? 'bg-emerald-500/85' : 'bg-rose-500/85'
            }`}
          />
        )}
      </div>

      <div className="flex justify-between text-[10px] text-slate-400 mt-1 px-0.5">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>

      <div className="mt-3 space-y-1.5">
        {roomBookings.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 px-2.5 py-2 rounded border border-slate-200"
          >
            <span className="font-mono font-semibold text-slate-800">
              {minutesToLabel(b.start)} – {minutesToLabel(b.end)}
            </span>
            <span className="text-slate-700">{b.bookedBy}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
