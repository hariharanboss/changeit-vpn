import React from 'react';
import { ArrowDownLeft, ArrowUpRight, Zap, Globe2, Activity } from 'lucide-react';
import { TelemetryData } from '../types';

interface TelemetryCardsProps {
  telemetry: TelemetryData;
  isConnected: boolean;
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let idx = 0;
  let val = bytes;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val >= 100 || idx === 0 ? val.toFixed(0) : val.toFixed(2)} ${units[idx]}`;
}

function formatSpeed(mbPerSec: number): { value: string; unit: string } {
  if (!mbPerSec || mbPerSec <= 0) return { value: '0.0', unit: 'KB/s' };
  if (mbPerSec < 1) {
    const kb = mbPerSec * 1024;
    return { value: kb >= 100 ? kb.toFixed(0) : kb.toFixed(1), unit: 'KB/s' };
  }
  return { value: mbPerSec.toFixed(2), unit: 'MB/s' };
}

export const TelemetryCards: React.FC<TelemetryCardsProps> = ({ telemetry, isConnected }) => {
  const dl = isConnected ? formatSpeed(telemetry.downloadSpeedMbps) : { value: '0.0', unit: 'KB/s' };
  const ul = isConnected ? formatSpeed(telemetry.uploadSpeedMbps) : { value: '0.0', unit: 'KB/s' };
  const totalBytes = (telemetry.bytesIn || 0) + (telemetry.bytesOut || 0);

  return (
    <div className="space-y-2.5 w-full max-w-sm mx-auto select-none">
      <div className="grid grid-cols-2 gap-3 w-full">
        {/* Download Speed Pill */}
        <div className="h-[64px] bg-[#141824]/70 backdrop-blur-md border border-white/5 rounded-2xl px-3.5 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ArrowDownLeft className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider truncate">Download</p>
              <p className="text-sm font-bold text-white font-mono tabular-nums leading-tight mt-0.5 flex items-baseline">
                <span>{dl.value}</span>
                <span className="text-[9px] text-gray-400 font-normal ml-1">{dl.unit}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Upload Speed Pill */}
        <div className="h-[64px] bg-[#141824]/70 backdrop-blur-md border border-white/5 rounded-2xl px-3.5 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider truncate">Upload</p>
              <p className="text-sm font-bold text-white font-mono tabular-nums leading-tight mt-0.5 flex items-baseline">
                <span>{ul.value}</span>
                <span className="text-[9px] text-gray-400 font-normal ml-1">{ul.unit}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Latency Pill */}
        <div className="h-[60px] bg-[#141824]/70 backdrop-blur-md border border-white/5 rounded-2xl px-3.5 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Zap className="w-3.5 h-3.5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider truncate">Ping Latency</p>
              <p className="text-xs font-bold text-white font-mono tabular-nums leading-tight mt-0.5 flex items-baseline">
                <span>{isConnected ? telemetry.latencyMs : '--'}</span>
                <span className="text-[9px] text-gray-400 font-normal ml-1">ms</span>
              </p>
            </div>
          </div>
        </div>

        {/* Masked IP Pill */}
        <div className="h-[60px] bg-[#141824]/70 backdrop-blur-md border border-white/5 rounded-2xl px-3.5 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <Globe2 className="w-3.5 h-3.5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider truncate">Virtual IP</p>
              <p className="text-xs font-semibold text-white font-mono leading-tight mt-0.5 truncate">
                {isConnected ? telemetry.publicIp : 'Hidden'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Session Bandwidth Usage Bar */}
      <div className="h-[36px] bg-[#141824]/70 backdrop-blur-md border border-white/5 rounded-xl px-3.5 flex items-center justify-between text-[11px] font-mono">
        <div className="flex items-center space-x-1.5 text-gray-400">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-[10px] uppercase tracking-wider">Bandwidth</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-300 tabular-nums">
          <span className="text-emerald-400">↓ {formatBytes(telemetry.bytesIn)}</span>
          <span className="text-gray-600">•</span>
          <span className="text-blue-400">↑ {formatBytes(telemetry.bytesOut)}</span>
          <span className="text-gray-600">|</span>
          <span className="text-white font-semibold">{formatBytes(totalBytes)}</span>
        </div>
      </div>
    </div>
  );
};
