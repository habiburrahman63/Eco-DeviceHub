import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';

export default function CountdownTimer({ targetTime, size = 'normal', variant = 'purple' }) {
  const { days, hours, minutes, seconds } = useCountdown(targetTime);

  const formatTwoDigits = (num) => String(num).padStart(2, '0');

  if (size === 'compact') {
    return (
      <div className="flex items-center gap-1 font-mono text-xs font-bold text-white bg-purple-900/80 px-2 py-1 rounded">
        <span>{formatTwoDigits(days)}d</span>:
        <span>{formatTwoDigits(hours)}h</span>:
        <span>{formatTwoDigits(minutes)}m</span>:
        <span>{formatTwoDigits(seconds)}s</span>
      </div>
    );
  }

  const isDark = variant === 'dark';

  return (
    <div className="flex items-center gap-2">
      <div className={`flex flex-col items-center justify-center min-w-[50px] p-1.5 rounded-lg border ${
        isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-200 text-gray-900'
      }`}>
        <span className="text-base md:text-lg font-bold font-mono leading-tight">{formatTwoDigits(days)}</span>
        <span className="text-[10px] uppercase font-semibold text-gray-400">Days</span>
      </div>
      <span className="text-gray-400 font-bold">:</span>

      <div className={`flex flex-col items-center justify-center min-w-[50px] p-1.5 rounded-lg border ${
        isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-200 text-gray-900'
      }`}>
        <span className="text-base md:text-lg font-bold font-mono leading-tight">{formatTwoDigits(hours)}</span>
        <span className="text-[10px] uppercase font-semibold text-gray-400">Hr</span>
      </div>
      <span className="text-gray-400 font-bold">:</span>

      <div className={`flex flex-col items-center justify-center min-w-[50px] p-1.5 rounded-lg border ${
        isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-200 text-gray-900'
      }`}>
        <span className="text-base md:text-lg font-bold font-mono leading-tight">{formatTwoDigits(minutes)}</span>
        <span className="text-[10px] uppercase font-semibold text-gray-400">Min</span>
      </div>
      <span className="text-gray-400 font-bold">:</span>

      <div className={`flex flex-col items-center justify-center min-w-[50px] p-1.5 rounded-lg border ${
        isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-100 border-gray-200 text-gray-900'
      }`}>
        <span className="text-base md:text-lg font-bold font-mono leading-tight">{formatTwoDigits(seconds)}</span>
        <span className="text-[10px] uppercase font-semibold text-gray-400">Sec</span>
      </div>
    </div>
  );
}
