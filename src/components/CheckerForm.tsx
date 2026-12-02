import React from 'react';
import { Building2, Clock, Lock, Unlock, Search, RotateCcw, Users } from 'lucide-react';
import { MAX_DURATION_MINUTES, Room } from '../types';
import { minutesToLabel } from '../utils/booking';

interface CheckerFormProps {
  room: Room;
  roomBlocked: boolean;
  startTime: string;
  durationInput: string;
  currentTimeMinutes: number;
  onToggleBlocked: (blocked: boolean) => void;
  onStartTimeChange: (value: string) => void;
  onDurationChange: (value: string) => void;
  onCheck: () => void;
  onReset: () => void;
}

export const CheckerForm: React.FC<CheckerFormProps> = ({
  room,
  roomBlocked,
  startTime,
  durationInput,
  currentTimeMinutes,
  onToggleBlocked,
  onStartTimeChange,
  onDurationChange,
  onCheck,
  onReset,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheck();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-sm space-y-5"
    >
      {/* Room header + Blocked status control (AC4) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
              roomBlocked ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
            }`}
          >
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-semibold text-slate-900 text-base">{room.name}</h2>
              <span
                className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                  roomBlocked
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {roomBlocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                {roomBlocked ? 'Blocked' : 'Open'}
              </span>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
              <span>{room.building}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Capacity {room.capacity}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
          <label
            htmlFor="room-blocked-toggle"
            className="text-xs font-medium text-slate-700 select-none cursor-pointer"
          >
            Room Status (AC4)
          </label>
          <button
            id="room-blocked-toggle"
            type="button"
            role="switch"
            aria-checked={roomBlocked}
            onClick={() => onToggleBlocked(!roomBlocked)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 ${
              roomBlocked ? 'bg-rose-600' : 'bg-emerald-500'
            }`}
          >
            <span className="sr-only">Toggle blocked room status</span>
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                roomBlocked ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Time & Duration inputs (AC1, AC2, AC6) */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-sky-600" />
            <h3 className="font-semibold text-slate-900 text-sm">Check Booking Slot</h3>
          </div>
          <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
            Reference time: <strong className="text-slate-800">{minutesToLabel(currentTimeMinutes)}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="start-time-input"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Start Time (24h HH:MM, after {minutesToLabel(currentTimeMinutes)})
            </label>
            <input
              id="start-time-input"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 12:30"
              value={startTime}
              onChange={(e) => onStartTimeChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div>
            <label
              htmlFor="duration-input"
              className="block text-xs font-medium text-slate-700 mb-1"
            >
              Duration in minutes (1 – {MAX_DURATION_MINUTES})
            </label>
            <input
              id="duration-input"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 60"
              value={durationInput}
              onChange={(e) => onDurationChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          id="check-availability-btn"
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-sky-700 transition-colors w-full sm:w-auto"
        >
          <Search className="w-4 h-4" /> Check Availability
        </button>
        <button
          id="reset-btn"
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </form>
  );
};
