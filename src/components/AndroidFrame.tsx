import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Wifi, Battery, Signal } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
  title: string;
}

export default function AndroidFrame({ children, title }: AndroidFrameProps) {
  const [currentTime, setCurrentTime] = useState('20:00');
  const [batteryLevel, setBatteryLevel] = useState(88);
  const [previewMode, setPreviewMode] = useState<'android' | 'full'>('android');

  // Update mock system time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      const strHours = hours < 10 ? '0' + hours : hours;
      const strMinutes = minutes < 10 ? '0' + minutes : minutes;
      setCurrentTime(`${strHours}:${strMinutes}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans transition-all duration-300">
      {/* Top Controls Bar */}
      <div className="w-full bg-slate-900/90 border-b border-slate-800 px-4 py-2 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <Smartphone id="icon_android_status" className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-mono tracking-tight text-slate-300">
            {title} — <span className="text-emerald-400/90 font-semibold font-sans">Android Mobile Shell</span>
          </span>
        </div>
        
        <div className="flex items-center bg-slate-950/70 rounded-full p-1 border border-slate-800 gap-1">
          <button
            id="toggle_android_mode"
            onClick={() => setPreviewMode('android')}
            className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              previewMode === 'android'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Switch to Android Phone Emulator Frame"
          >
            <Smartphone className="h-3 w-3" />
            Android Shell
          </button>
          <button
            id="toggle_full_mode"
            onClick={() => setPreviewMode('full')}
            className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              previewMode === 'full'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Switch to Full Width Web PWA Mode"
          >
            <Monitor className="h-3.3 w-3" />
            Full Web PWA
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-2 sm:p-4 overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-999">
        {previewMode === 'android' ? (
          /* Render interactive physical mock Android Phone Frame */
          <div className="relative w-full max-w-[410px] h-[840px] md:h-[820px] max-h-[92vh] bg-slate-900 rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-[6px] border-slate-800 flex flex-col transition-all duration-300 transform scale-100 ring-2 ring-emerald-500/10">
            
            {/* Top Ear Speaker & Camera Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-slate-900 rounded-b-2xl z-40 flex items-center justify-center gap-3">
              <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
              <div className="w-3.5 h-3.5 bg-slate-950 rounded-full border border-slate-800/80 relative">
                <div className="absolute inset-1 bg-blue-900/50 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Simulated Glass Highlight Reflection */}
            <div className="absolute top-0 right-0 left-0 bottom-0 rounded-[40px] border border-white/[0.04] pointer-events-none z-30"></div>

            {/* Android Screen - Inner UI Box */}
            <div className="flex-1 w-full bg-slate-950 rounded-[36px] overflow-hidden flex flex-col relative z-20 border border-slate-900">
              
              {/* Android Custom Status Bar */}
              <div className="w-full bg-slate-950 px-5 pt-3 pb-1 flex items-center justify-between text-[11px] font-sans text-slate-200 select-none z-30">
                <span className="font-semibold">{currentTime}</span>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Signal className="h-3.5 w-3.5 text-slate-300" />
                  <span className="font-semibold text-[9px] tracking-widest">5G</span>
                  <Wifi className="h-3.5 w-3.5 text-slate-300" />
                  <div className="flex items-center gap-0.5">
                    <Battery className="h-3.5 w-3.5 rotate-90 transform text-emerald-400" />
                    <span className="text-[10px] font-mono leading-none">{batteryLevel}%</span>
                  </div>
                </div>
              </div>

              {/* Real App Interface Content Goes Here */}
              <div className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden relative">
                {children}
              </div>

              {/* Android Bottom Soft Navigation Pill */}
              <div className="w-full bg-slate-950 pb-2.5 pt-1.5 flex justify-center items-center z-30 select-none">
                <div className="w-28 h-1 bg-slate-700/85 rounded-full hover:bg-slate-600 transition-colors cursor-pointer"></div>
              </div>

            </div>
          </div>
        ) : (
          /* Full Screen Web PWA View Mode */
          <div className="w-full max-w-7xl h-full flex flex-col bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden flex-1 self-stretch">
            {/* Embedded PWA Style Top bar indicator */}
            <div className="w-full bg-slate-900/50 px-6 py-2 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-mono text-slate-300">PWA Mode: Running Native Web Service</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Wifi className="h-3 w-3 text-emerald-400" /> Connected
                </span>
                <span className="text-slate-300">Engine Output: Local Sandbox</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-1 sm:p-3">
              {children}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
