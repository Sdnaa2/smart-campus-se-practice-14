import { useState } from 'react';
import { Building2, Code2 } from 'lucide-react';
import { CURRENT_TIME_MINUTES, SAMPLE_BOOKINGS, SAMPLE_ROOMS } from './data';
import { AvailabilityDecision } from './types';
import { evaluateRoomAvailability } from './utils/availability';
import { CheckerForm } from './components/CheckerForm';
import { ResultPanel } from './components/ResultPanel';
import { BookingTimeline } from './components/BookingTimeline';

const PRIMARY_ROOM = SAMPLE_ROOMS[0]; // Aurora Hall (fictional single campus room)
const PRIMARY_BOOKINGS = Object.freeze(
  SAMPLE_BOOKINGS.filter((b) => b.roomId === PRIMARY_ROOM.id)
);

export function App() {
  const [roomBlocked, setRoomBlocked] = useState<boolean>(PRIMARY_ROOM.blocked);
  const [startTime, setStartTime] = useState<string>('12:30');
  const [durationInput, setDurationInput] = useState<string>('60');
  const [decision, setDecision] = useState<AvailabilityDecision | null>(null);

  const handleCheck = () => {
    const nextDecision = evaluateRoomAvailability({
      roomId: PRIMARY_ROOM.id,
      roomName: PRIMARY_ROOM.name,
      roomBlocked,
      startTime,
      durationMinutes: durationInput,
      currentTimeMinutes: CURRENT_TIME_MINUTES,
      existingBookings: PRIMARY_BOOKINGS,
    });
    setDecision(nextDecision);
  };

  const handleReset = () => {
    setRoomBlocked(false);
    setStartTime('12:30');
    setDurationInput('60');
    setDecision(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Smart Campus Room Availability Checker
              </h1>
              <p className="text-xs text-slate-500">
                Code-Based Track (React + TypeScript) — Practice #12 / #13 Shared Contract
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
            <Code2 className="w-3.5 h-3.5" /> Code-Based v0.2.0
          </span>
        </div>
      </header>

      <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          <div className="lg:col-span-2 space-y-5">
            <CheckerForm
              room={PRIMARY_ROOM}
              roomBlocked={roomBlocked}
              startTime={startTime}
              durationInput={durationInput}
              currentTimeMinutes={CURRENT_TIME_MINUTES}
              onToggleBlocked={setRoomBlocked}
              onStartTimeChange={setStartTime}
              onDurationChange={setDurationInput}
              onCheck={handleCheck}
              onReset={handleReset}
            />
            <ResultPanel decision={decision} />
          </div>
          <div className="space-y-5">
            <BookingTimeline
              room={PRIMARY_ROOM}
              bookings={PRIMARY_BOOKINGS}
              candidate={decision ? decision.interval : null}
              isAvailable={decision ? decision.available : null}
            />
          </div>
        </div>
      </main>

      <footer className="py-5 px-4 text-center text-xs text-slate-400 border-t border-slate-200/70 bg-white">
        Fictional campus room data (Aurora Hall) — read-only checks, zero PII, no bookings modified.
      </footer>
    </div>
  );
}

export default App;
