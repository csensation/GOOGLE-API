import React, { useState, useEffect } from 'react';
import { MapPin, Shield, Activity, RefreshCw, Cpu, CheckCircle } from 'lucide-react';

interface NodeLocation {
  id: string;
  name: string;
  coords: string;
  timezone: string;
  offset: number; // relative to UTC
  state: 'Operational' | 'Secured' | 'Optimized';
  ip: string;
  x: number; // percentage width
  y: number; // percentage height
  latencyDefault: number;
}

const NODES: NodeLocation[] = [
  { id: 'palo_alto', name: 'Palo Alto', coords: '37.4419° N, 122.1430° W', timezone: 'US Pacific', offset: -7, state: 'Secured', ip: '198.51.100.41', x: 22, y: 38, latencyDefault: 12 },
  { id: 'zurich', name: 'Zurich', coords: '47.3769° N, 8.5417° E', timezone: 'Europe Central', offset: 2, state: 'Secured', ip: '203.0.113.88', x: 48, y: 32, latencyDefault: 38 },
  { id: 'singapore', name: 'Singapore', coords: '1.3521° N, 103.8198° E', timezone: 'Singapore Standard', offset: 8, state: 'Operational', ip: '198.51.100.105', x: 74, y: 64, latencyDefault: 18 },
  { id: 'tokyo', name: 'Tokyo', coords: '35.6762° N, 139.6503° E', timezone: 'Japan Standard', offset: 9, state: 'Optimized', ip: '203.0.113.220', x: 82, y: 40, latencyDefault: 14 },
];

export default function LocationMap() {
  const [selectedNode, setSelectedNode] = useState<NodeLocation>(NODES[3]); // Default to Tokyo
  const [latencies, setLatencies] = useState<Record<string, number>>({
    palo_alto: 12,
    zurich: 38,
    singapore: 18,
    tokyo: 14,
  });
  const [pinging, setPinging] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Keep track of real-time clock tickers
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format local node time accurately
  const getNodeTime = (offset: number) => {
    // Calculate UTC time
    const utc = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    // Create new Date object relative to the offset
    const nodeTimeObj = new Date(utc + 3600000 * offset);
    return nodeTimeObj.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const handlePingTest = () => {
    if (pinging) return;
    setPinging(true);

    // Simulate individual variable network scan roundtrip latencies
    setTimeout(() => {
      setLatencies({
        palo_alto: Math.floor(Math.random() * 8) + 8,
        zurich: Math.floor(Math.random() * 12) + 32,
        singapore: Math.floor(Math.random() * 10) + 14,
        tokyo: Math.floor(Math.random() * 6) + 10,
      });
      setPinging(false);
    }, 1500);
  };

  return (
    <div className="w-full mt-4 flex flex-col gap-8 pointer-events-auto select-none">
      <div className="liquid-glass border border-white/10 p-6 md:p-8 rounded-2xl relative overflow-hidden group">
        
        {/* Subtle decorative background scanning grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* Left Block: Map representation & active node coordinate system */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-wider font-mono text-gray-400">Tactical Map State</span>
              <h3 className="text-xl md:text-2xl font-light text-white tracking-tight">Global Coordination Backplate</h3>
            </div>

            {/* Stylized Node Coordinates Screen */}
            <div className="relative aspect-[16/9] w-full bg-black/40 border border-white/5 rounded-xl overflow-hidden flex items-center justify-center p-4">
              
              {/* Custom styled vector mapping visual backplate */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Simulated geographic grids and coordinate structures */}
                <path d="M 0 50 Q 25 15, 50 50 T 100 50" fill="none" stroke="currentColor" strokeWidth="0.2" className="text-white" />
                <path d="M 0 35 Q 25 65, 50 20 T 100 80" fill="none" stroke="currentColor" strokeWidth="0.1" className="text-white" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="2 4" className="text-white" />
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.08" className="text-white" strokeDasharray="1 1" />
                
                {/* Connected network fiber path links between selected nodes */}
                {NODES.map((node, i) => {
                  const nextNode = NODES[(i + 1) % NODES.length];
                  return (
                    <line 
                      key={node.id} 
                      x1={node.x} 
                      y1={node.y} 
                      x2={nextNode.x} 
                      y2={nextNode.y} 
                      stroke="rgba(255, 255, 255, 0.15)" 
                      strokeWidth="0.3" 
                      strokeDasharray={pinging ? "2 2" : "none"}
                      className={pinging ? "animate-pulse" : ""}
                    />
                  );
                })}
              </svg>

              {/* Dynamic Coordinate Grid Markers */}
              {NODES.map((node) => {
                const isActive = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className="absolute group/pin cursor-pointer focus:outline-none"
                    style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
                  >
                    {/* Ring ping animations */}
                    {isActive && (
                      <span className="absolute -inset-4 rounded-full border border-white/40 animate-ping opacity-75 pointer-events-none" />
                    )}
                    <span className="absolute -inset-2 rounded-full border border-white/10 group-hover/pin:border-white/30 transition-all pointer-events-none" />
                    
                    {/* Glowing Core Pin */}
                    <div className={`w-3 h-3 rounded-full border transition-all ${
                      isActive 
                        ? 'bg-white border-white shadow-[0_0_12px_rgba(255,255,255,0.8)] scale-110' 
                        : 'bg-black/80 border-white/30 group-hover/pin:border-white group-hover/pin:bg-white/40'
                    }`} />

                    {/* Pop Label above pin */}
                    <span className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 font-mono text-[10px] tracking-wider px-1.5 py-0.5 rounded border pointer-events-none whitespace-nowrap transition-all duration-300 ${
                      isActive 
                        ? 'bg-white text-black border-white opacity-100 translate-y-0 shadow-lg' 
                        : 'bg-black/90 text-gray-400 border-white/10 opacity-0 group-hover/pin:opacity-100 translate-y-1'
                    }`}>
                      {node.name}
                    </span>
                  </button>
                );
              })}

              {/* HUD Screen Overlays */}
              <div className="absolute top-3 left-4 font-mono text-[9px] text-gray-500 flex flex-col gap-0.5 pointer-events-none">
                <span>SYSTEM REGION: MULTI-REGION</span>
                <span>SECURE CHANNELS: OPERATIONAL</span>
              </div>

              <div className="absolute bottom-3 right-4 font-mono text-[9px] text-gray-500 flex flex-col items-end gap-0.5 pointer-events-none">
                <span>TELEMETRY VERIFIED</span>
                <span>LATENCY MATRIX SINK</span>
              </div>
            </div>
          </div>

          {/* Right Block: Active Telemetry Data Card */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Selected Node Profile Header */}
              <div className="border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <MapPin className="w-4 h-4 text-white" />
                  <h4 className="text-lg font-semibold tracking-tight text-white">{selectedNode.name}</h4>
                  <span className={`ml-auto text-[10px] font-mono px-2 py-0.5 rounded border ${
                    selectedNode.state === 'Secured' 
                      ? 'bg-white/5 text-emerald-400 border-emerald-500/20' 
                      : 'bg-white/5 text-blue-400 border-blue-500/20'
                  }`}>
                    {selectedNode.state}
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-mono">{selectedNode.coords}</p>
              </div>

              {/* Time and Telemetry Fields */}
              <div className="space-y-4">
                
                {/* Node Time */}
                <div className="grid grid-cols-2 gap-2 border-b border-white/5 pb-3">
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">Zone</span>
                    <span className="text-xs font-medium text-gray-300">{selectedNode.timezone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">Local Time</span>
                    <span className="text-xs font-semibold text-white font-mono">{getNodeTime(selectedNode.offset)}</span>
                  </div>
                </div>

                {/* Node IP Addressing & Identity */}
                <div className="grid grid-cols-2 gap-2 border-b border-white/5 pb-3">
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">System IP</span>
                    <span className="text-xs font-mono text-gray-300">{selectedNode.ip}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 font-mono block uppercase">Active Latency</span>
                    <span className="text-xs font-semibold text-white font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {latencies[selectedNode.id]} ms
                    </span>
                  </div>
                </div>

                {/* Encryption Framework info */}
                <div className="bg-white/3 border border-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-3.5 h-3.5 text-white/80" />
                    <span className="text-xs font-semibold text-white/90">Sovereign Tunnel Status</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                    End-to-end multi-party encryption is fully synchronized. Proposals originating from this zone route securely via zero-knowledge channels.
                  </p>
                </div>

              </div>
            </div>

            {/* Run Ping Diagnostic Trigger */}
            <div className="pt-6 mt-6 border-t border-white/15">
              <button
                onClick={handlePingTest}
                disabled={pinging}
                className={`w-full py-2.5 rounded-lg font-mono text-xs font-semibold tracking-wider uppercase border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  pinging 
                    ? 'border-white/5 bg-white/5 text-gray-500 cursor-wait' 
                    : 'border-white/20 bg-white/5 text-white hover:border-white hover:bg-white hover:text-black'
                }`}
              >
                {pinging ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Pinging Host Matrix...</span>
                  </>
                ) : (
                  <>
                    <Activity className="w-3.5 h-3.5" />
                    <span>Run Ping Diagnostic</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
