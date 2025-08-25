import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  Maximize,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Camera as CameraIcon,
  X,
  ZoomIn,
  ZoomOut,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';

const ITEMS_PER_PAGE = 6;

const LiveMonitoringPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [fullscreenCam, setFullscreenCam] = useState(null);
  const [muted, setMuted] = useState(true);
  const [zoom, setZoom] = useState(1);

  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'launchpad-1', label: 'Launchpad 1' },
    { value: 'launchpad-2', label: 'Launchpad 2' },
    { value: 'launchpad-3', label: 'Launchpad 3' },
    { value: 'queuepad-1', label: 'Queuepad 1' },
    { value: 'queuepad-2', label: 'Queuepad 2' },
    { value: 'queuepad-3', label: 'Queuepad 3' },
  ];

  const cameraFeeds = useMemo(() => {
    const zones = ['launchpad-1','launchpad-2','launchpad-3','queuepad-1','queuepad-2','queuepad-3'];
    return Array.from({ length: 18 }, (_, i) => {
      const zone = zones[i % zones.length];
      return {
        id: `cam-${String(i + 1).padStart(4, '0')}`,
        name: `Cam ${String(1000 + i)}`,
        status: 'active',
        zone,
        resolution: i % 2 === 0 ? '1080p' : '720p',
      };
    });
  }, []);

  useEffect(() => setPage(1), [activeFilter, searchQuery]);

  const currentTitle = useMemo(() => {
    if (activeFilter === 'all') return 'Entry Area';
    const f = filterOptions.find(x => x.value === activeFilter);
    return f ? f.label : 'Entry Area';
  }, [activeFilter]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cameraFeeds.filter((c) => {
      const matchesFilter = activeFilter === 'all' ? true : c.zone === activeFilter;
      const matchesSearch = !q || c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [cameraFeeds, activeFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const start = (page - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const openFullscreen = (cam) => { setFullscreenCam(cam); setMuted(true); setZoom(1); };
  const closeFullscreen = () => setFullscreenCam(null);
  const toggleMute = () => setMuted((m) => !m);
  const doSnapshot = () => alert(`Snapshot captured for ${fullscreenCam?.name || ''}`);
  const zoomIn = () => setZoom((z) => Math.min(3, z + 0.25));
  const zoomOut = () => setZoom((z) => Math.max(1, z - 0.25));

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Top bar: title left; RIGHT: Search → Filter → Pagination */}
      <div className="px-6 pt-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <h1 className="text-2xl font-semibold text-gray-900">{currentTitle}</h1>

          <div className="flex items-center gap-3 flex-wrap justify-end">
            {/* Search */}
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by cam ID/area"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-72 text-sm bg-white"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <select
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer min-w-[160px]"
              >
                {filterOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* Pagination */}
            <button
              onClick={goPrev}
              disabled={page === 1}
              className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent"
              aria-label="Previous page"
            >
              <ChevronLeft size={18} className="text-gray-700" />
            </button>
            <div className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg">
              {page}/{totalPages}
            </div>
            <button
              onClick={goNext}
              disabled={page === totalPages}
              className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent"
              aria-label="Next page"
            >
              <ChevronRight size={18} className="text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {pageItems.length === 0 ? (
          <div className="text-gray-500 text-sm">No cameras found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 xl:grid-rows-2 gap-6 xl:min-h-[calc(100vh-180px)]">
            {pageItems.map((camera) => (
              <div
                key={camera.id}
                className="relative bg-black rounded-xl overflow-hidden h-64 sm:h-80 xl:h-full group shadow"
              >
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('/api/placeholder/960/540')`, backgroundSize: 'cover' }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 opacity-70" />
                </div>

                <div className="absolute top-3 left-3">
                  <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow">
                    <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                    LIVE
                  </div>
                </div>

                <div className="absolute top-3 right-3">
                  <div className="bg-black/60 text-white px-2 py-1 rounded text-xs font-medium">{camera.resolution}</div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between text-white">
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{camera.name}</div>
                      <div className="text-[11px] text-white/80 truncate">
                        {camera.id} • {camera.zone.replace('-', ' ').toUpperCase()}
                      </div>
                    </div>
                    {/* Only fullscreen button on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="p-2 bg-white/20 hover:bg-white/30 rounded-lg"
                        title="Fullscreen"
                        onClick={() => openFullscreen(camera)}
                      >
                        <Maximize size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen overlay */}
      {fullscreenCam && (
        <div className="fixed inset-0 z-50 bg-black">
          <div className="absolute top-0 inset-x-0 h-14 bg-black/60 backdrop-blur flex items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-md text-xs font-semibold">
                <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                LIVE
              </div>
              <div className="text-white/90 text-sm">
                {fullscreenCam.name} <span className="text-white/60">• {fullscreenCam.id}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-white/80 text-xs px-2 py-1 rounded bg-white/10">{fullscreenCam.resolution}</div>
              <button onClick={closeFullscreen} className="p-2 rounded-lg hover:bg-white/10 text-white" aria-label="Close fullscreen">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="w-full h-full flex items-center justify-center">
            <div className="relative w-[92vw] h-[80vh] bg-black overflow-hidden rounded-lg" style={{ transform: `scale(${zoom})` }}>
              <video className="w-full h-full object-cover" autoPlay playsInline muted={muted} loop poster="/api/placeholder/1280/720" />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 space-y-2">
                <button className="p-2 rounded bg-white/10 hover:bg-white/20 text-white" title="Pan Up"><ArrowUp size={18} /></button>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded bg-white/10 hover:bg-white/20 text-white" title="Pan Left"><ArrowLeft size={18} /></button>
                  <button className="p-2 rounded bg-white/10 hover:bg-white/20 text-white" title="Pan Right"><ArrowRight size={18} /></button>
                </div>
                <button className="p-2 rounded bg-white/10 hover:bg-white/20 text-white" title="Pan Down"><ArrowDown size={18} /></button>
              </div>

              <div className="absolute inset-x-0 bottom-4 flex items-center justify-center">
                <div className="flex items-center gap-3 bg-black/50 backdrop-blur px-3 py-2 rounded-lg">
                  <button onClick={toggleMute} className="p-2 rounded hover:bg-white/10 text-white" title={muted ? 'Unmute' : 'Mute'}>
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <button onClick={zoomOut} className="p-2 rounded hover:bg-white/10 text-white" title="Zoom Out"><ZoomOut size={18} /></button>
                  <div className="text-xs text-white/80 min-w-[48px] text-center">{Math.round(zoom * 100)}%</div>
                  <button onClick={zoomIn} className="p-2 rounded hover:bg-white/10 text-white" title="Zoom In"><ZoomIn size={18} /></button>
                  <button onClick={doSnapshot} className="p-2 rounded hover:bg-white/10 text-white" title="Snapshot"><CameraIcon size={18} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveMonitoringPage;