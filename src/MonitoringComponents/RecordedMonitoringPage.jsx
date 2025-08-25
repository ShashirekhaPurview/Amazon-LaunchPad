import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Calendar as CalendarIcon,
  Clock,
  Play,
  Pause,
  Volume2,
  Settings,
} from 'lucide-react';

const ZONES = [
  { value: 'all', label: 'All' },
  { value: 'launchpad-1', label: 'Launchpad 1' },
  { value: 'launchpad-2', label: 'Launchpad 2' },
  { value: 'launchpad-3', label: 'Launchpad 3' },
  { value: 'queuepad-1', label: 'Queuepad 1' },
  { value: 'queuepad-2', label: 'Queuepad 2' },
  { value: 'queuepad-3', label: 'Queuepad 3' },
];

function pad2(n) { return String(n).padStart(2, '0'); }
function formatAMPM(h, m) {
  const am = h < 12;
  const hh = ((h + 11) % 12) + 1;
  return `${pad2(hh)}:${pad2(m)} ${am ? 'AM' : 'PM'}`;
}
function formatDateTimeString(d) {
  const dd = pad2(d.getDate());
  const mm = pad2(d.getMonth() + 1);
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}  ${formatAMPM(d.getHours(), d.getMinutes())}`;
}

const RecordedMonitoringPage = () => {
  const [activeZone, setActiveZone] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // default time window
  const [from, setFrom] = useState(() => { const d = new Date(); d.setDate(d.getDate() - 2); d.setHours(22,50,0,0); return d; });
  const [to, setTo] = useState(() => { const d = new Date(); d.setHours(23,0,0,0); return d; });

  // calendar popover
  const [calOpen, setCalOpen] = useState(false);
  const [fromDate, setFromDate] = useState(() => from.toISOString().slice(0,10));
  const [fromTime, setFromTime] = useState(() => `${pad2(from.getHours())}:${pad2(from.getMinutes())}`);
  const [toDate, setToDate] = useState(() => to.toISOString().slice(0,10));
  const [toTime, setToTime] = useState(() => `${pad2(to.getHours())}:${pad2(to.getMinutes())}`);
  const calRef = useRef(null);

  // same height for list & player (tweak if your global navbar/spacing differs)
  const CONTENT_HEIGHT = 'calc(100vh - 210px)';

  // demo recordings
  const recordings = useMemo(() => {
    const list = [];
    const zones = ['launchpad-1','launchpad-2','launchpad-3','queuepad-1','queuepad-2','queuepad-3'];
    for (let i = 0; i < 18; i++) {
      const zone = zones[i % zones.length];
      const dt = new Date(from.getTime() + (i * 60 + 50) * 60 * 1000);
      list.push({
        id: `cam-${String(1000 + i)}`,
        name: `Cam ${String(1000 + i)}`,
        zone,
        when: dt,
        thumb: '/api/placeholder/320/180',
        durationSec: 60 * (50 + (i % 10)),
      });
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // static demo

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return recordings.filter(r => {
      const inZone = activeZone === 'all' ? true : r.zone === activeZone;
      const inSearch = !q || r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.zone.includes(q);
      const inWindow = r.when >= from && r.when <= to;
      return inZone && inSearch && inWindow;
    });
  }, [recordings, activeZone, searchQuery, from, to]);

  const [selected, setSelected] = useState(null);
  useEffect(() => {
    if (!selected || !filtered.includes(selected)) setSelected(filtered[0] || null);
  }, [filtered, selected]);

  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(0);
  const duration = selected ? selected.durationSec : 0;

  useEffect(() => {
    if (!playing || !duration) return;
    const t = setInterval(() => setPos((p) => (p + 1 > duration ? duration : p + 1)), 1000);
    return () => clearInterval(t);
  }, [playing, duration]);

  useEffect(() => { setPos(0); setPlaying(true); }, [selected]);

  // close calendar when clicking outside
  useEffect(() => {
    const onClick = (e) => {
      if (!calRef.current) return;
      if (calOpen && !calRef.current.contains(e.target)) setCalOpen(false);
    };
    window.addEventListener('mousedown', onClick);
    return () => window.removeEventListener('mousedown', onClick);
  }, [calOpen]);

  const applyCalendar = () => {
    const f = new Date(`${fromDate}T${fromTime}:00`);
    const t = new Date(`${toDate}T${toTime}:00`);
    if (!isNaN(f.getTime())) setFrom(f);
    if (!isNaN(t.getTime())) setTo(t);
    setCalOpen(false);
  };

  const currentTitle = activeZone === 'all'
    ? 'Entry Area'
    : (ZONES.find(z => z.value === activeZone)?.label || 'Entry Area');

  return (
    <div className="bg-gray-50 min-h-screen overflow-hidden">
      {/* HEADER — gap below via mb-4 */}
      <div className="px-6 pt-6 pb-2">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          {/* LEFT: title */}
          <h2 className="text-lg font-semibold text-gray-800">{currentTitle}</h2>

          {/* RIGHT: Search → Filter → Calendar */}
          <div className="flex items-center gap-3 flex-wrap justify-end">
            {/* Search */}
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by cam ID/area"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-80 text-sm bg-white"
              />
            </div>

            {/* Zone filter */}
            <div className="relative">
              <select
                value={activeZone}
                onChange={(e) => setActiveZone(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer min-w-[160px]"
              >
                {ZONES.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Calendar icon */}
            <div className="relative" ref={calRef}>
              <button
                onClick={() => setCalOpen(v => !v)}
                className="p-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 text-gray-700"
                title="Filter by date & time"
                aria-label="Filter by date & time"
              >
                <CalendarIcon size={18} />
              </button>

              {calOpen && (
                <div className="absolute right-0 mt-2 w-[360px] bg-white border border-gray-200 rounded-lg shadow-xl p-4 z-10">
                  <div className="text-sm font-medium text-gray-800 mb-2">From Date and Time</div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="relative flex-1">
                      <CalendarIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                        className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg w-full text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div className="relative w-28">
                      <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="time"
                        value={fromTime}
                        onChange={(e) => setFromTime(e.target.value)}
                        className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg w-full text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="text-sm font-medium text-gray-800 mb-2">To Date and Time</div>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <CalendarIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                        className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg w-full text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div className="relative w-28">
                      <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="time"
                        value={toTime}
                        onChange={(e) => setToTime(e.target.value)}
                        className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg w-full text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end gap-2">
                    <button
                      onClick={() => setCalOpen(false)}
                      className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={applyCalendar}
                      className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Gap under header */}
        <div className="mb-4" />
      </div>

      {/* MAIN — equal heights, no page scroll jitter */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left column: results (fixed height) */}
          <div className="col-span-12 xl:col-span-4">
            <div className="flex flex-col" style={{ height: CONTENT_HEIGHT }}>
              <div className="bg-white border rounded-lg px-4 py-3 text-sm text-gray-700 shrink-0">
                Showing results from <b>{formatDateTimeString(from)}</b> to <b>{formatDateTimeString(to)}</b>
              </div>

              <div className="mt-3 bg-white border rounded-lg overflow-hidden flex-1">
                <div className="h-full overflow-auto no-scrollbar divide-y">
                  {filtered.map((rec) => {
                    const isSel = selected && selected.id === rec.id;
                    return (
                      <button
                        key={rec.id}
                        onClick={() => setSelected(rec)}
                        className={`w-full text-left px-3 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors ${isSel ? 'bg-gray-100' : ''}`}
                      >
                        <img src={rec.thumb} alt={rec.name} className="w-24 h-14 object-cover rounded-md border" />
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-900">{rec.name}</div>
                          <div className="text-gray-600 text-sm capitalize">{rec.zone.replace('-', ' ')}</div>
                          <div className="text-gray-500 text-xs">{formatDateTimeString(rec.when)}</div>
                        </div>
                      </button>
                    );
                  })}
                  {filtered.length === 0 && (
                    <div className="px-4 py-10 text-sm text-gray-500 text-center">
                      No recordings for the selected filters.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: player (same height) */}
          <div className="col-span-12 xl:col-span-8">
            <div className="relative bg-black rounded-lg overflow-hidden" style={{ height: CONTENT_HEIGHT }}>
              {/* Replace with real VOD player */}
              <img src="/api/placeholder/1200/675" alt="Recording" className="w-full h-full object-cover opacity-95" />
              <PlayerControls selected={selected} pos={pos} setPos={setPos} playing={playing} setPlaying={setPlaying} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function PlayerControls({ selected, pos, setPos, playing, setPlaying }) {
  const duration = selected ? selected.durationSec : 0;
  const fmt = (s) =>
    `${pad2(Math.floor((s || 0) / 3600))}:${pad2(Math.floor(((s || 0) % 3600) / 60))}.${pad2(Math.floor((s || 0) % 60))}`;

  return (
    <div className="absolute left-0 right-0 bottom-0 px-5 pb-4 pt-2 bg-gradient-to-t from-black/70 to-transparent">
      <div className="flex items-center gap-3">
        <div className="text-[11px] text-white/90 tabular-nums w-[60px]">{fmt(pos)}</div>
        <input
          type="range"
          min={0}
          max={duration || 1}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="flex-1 h-1.5 accent-white"
        />
        <div className="text-[11px] text-white/90 tabular-nums w-[60px]">{fmt(duration)}</div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="text-white font-semibold text-lg">{selected ? selected.name : '—'}</div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setPlaying(p => !p)}
            className="p-2 rounded-md bg-white/15 hover:bg-white/25 text-white"
            title={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white" title="Settings">
            <Settings size={18} />
          </button>
          <button className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white" title="Volume">
            <Volume2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecordedMonitoringPage;