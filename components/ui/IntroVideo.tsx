"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function IntroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Decorative rings with soft blue glow */}
      <div className="absolute -inset-3 rounded-3xl border border-[#BCE7FF] opacity-60 shadow-[0_0_20px_rgba(120,198,255,0.2)]" />
      <div className="absolute -inset-6 rounded-3xl border border-[#D6F0FF] opacity-40" />

      <div className="relative bg-gradient-to-br from-[#EAF7FF] via-white to-[#D6F0FF] rounded-2xl overflow-hidden border border-[#BCE7FF] shadow-[0_8px_30px_rgba(120,198,255,0.18)] aspect-[4/5]">
        {/* Placeholder when no video */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
          <div className="w-24 h-24 rounded-full bg-[#0F172A] border-2 border-[#78C6FF] flex items-center justify-center shadow-[0_0_15px_rgba(120,198,255,0.4)]">
            <span className="text-3xl font-bold text-[#78C6FF]">JM</span>
          </div>
          <div className="text-center space-y-1.5">
            <p className="text-[#0F172A] font-bold text-lg">Jayamurugan Balaji</p>
            <p className="text-[#475569] text-xs font-medium">Aspiring Full Stack Developer</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#BCE7FF] text-[#0284C7] text-xs font-semibold mt-3">
              <span>🎥</span> Intro video ready
            </div>
          </div>
          {/* Decorative code lines */}
          <div className="w-full mt-2 space-y-1.5 opacity-60">
            {["const dev = { passion: true };", "while(learning) { grow(); }", "buildPracticalApps();"].map(
              (line, i) => (
                <div
                  key={i}
                  className="text-[10px] font-mono text-[#0F172A] bg-white/70 border border-[#BCE7FF] rounded-lg px-3 py-1 truncate"
                >
                  {line}
                </div>
              )
            )}
          </div>
        </div>

        {/* Video element — hidden until file exists */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover hidden"
          poster="/images/video-poster.jpg"
          playsInline
          muted={muted}
          loop
          onEnded={() => setPlaying(false)}
        >
          <source src="/video/intro.mp4" type="video/mp4" />
        </video>

        {/* Controls overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
          <button
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="w-10 h-10 rounded-full bg-[#0F172A]/85 backdrop-blur-md flex items-center justify-center text-[#78C6FF] border border-[#78C6FF]/30 hover:bg-[#78C6FF] hover:text-[#0F172A] hover:border-transparent transition-all duration-200 shadow-sm"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
            className="w-10 h-10 rounded-full bg-[#0F172A]/85 backdrop-blur-md flex items-center justify-center text-[#78C6FF] border border-[#78C6FF]/30 hover:bg-[#78C6FF] hover:text-[#0F172A] hover:border-transparent transition-all duration-200 shadow-sm"
          >
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
}
