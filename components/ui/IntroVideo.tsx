"use client";

import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function IntroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [videoAvailable, setVideoAvailable] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [videoAvailable]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !muted;
    videoRef.current.muted = newMuted;
    setMuted(newMuted);
  };

  return (
    <div className="relative w-full max-w-[280px] xs:max-w-xs sm:max-w-sm mx-auto">
      {/* Decorative rings with soft blue glow */}
      <div className="absolute -inset-2.5 sm:-inset-3 rounded-3xl border border-[#BCE7FF] dark:border-[#29445B] opacity-60 shadow-[0_0_20px_rgba(120,198,255,0.2)]" />
      <div className="absolute -inset-5 sm:-inset-6 rounded-3xl border border-[#D6F0FF] dark:border-[#29445B]/50 opacity-40" />

      <div className="relative bg-gradient-to-br from-[#EAF7FF] via-white to-[#D6F0FF] dark:from-[#0D1B2A] dark:via-[#12263A] dark:to-[#081321] rounded-2xl overflow-hidden border border-[#BCE7FF] dark:border-[#29445B] shadow-[0_8px_30px_rgba(120,198,255,0.18)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] aspect-[4/5]">
        {/* Placeholder shown if video is not yet placed in public/video/intro.mp4 */}
        {!videoAvailable && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 sm:gap-4 p-6 sm:p-8 z-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#0F172A] dark:bg-[#081321] border-2 border-[#78C6FF] flex items-center justify-center shadow-[0_0_15px_rgba(120,198,255,0.4)]">
              <span className="text-2xl sm:text-3xl font-bold text-[#78C6FF]">JM</span>
            </div>
            <div className="text-center space-y-1">
              <p className="text-[#0F172A] dark:text-[#F5FBFF] font-bold text-base sm:text-lg">Jayamurugan Balaji</p>
              <p className="text-[#475569] dark:text-[#A8BDCF] text-[11px] sm:text-xs font-medium">Aspiring Full Stack Developer</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 dark:bg-[#12263A]/80 border border-[#BCE7FF] dark:border-[#29445B] text-[#0284C7] dark:text-[#78C6FF] text-[11px] sm:text-xs font-semibold mt-2 sm:mt-3">
                <span>🎥</span> Add intro.mp4 to activate
              </div>
            </div>
            {/* Decorative code lines */}
            <div className="w-full mt-1 sm:mt-2 space-y-1 sm:space-y-1.5 opacity-60">
              {["const dev = { passion: true };", "while(learning) { grow(); }", "buildPracticalApps();"].map(
                (line, i) => (
                  <div
                    key={i}
                    className="text-[9px] sm:text-[10px] font-mono text-[#0F172A] dark:text-[#A8BDCF] bg-white/70 dark:bg-[#0D1B2A]/70 border border-[#BCE7FF] dark:border-[#29445B] rounded-lg px-2.5 sm:px-3 py-1 truncate"
                  >
                    {line}
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Video element */}
        <video
          ref={videoRef}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoAvailable ? "opacity-100 z-10" : "opacity-0 -z-10"
          }`}
          poster="/images/video-poster.jpg"
          playsInline
          autoPlay
          muted={muted}
          loop
          onCanPlay={() => setVideoAvailable(true)}
          onError={() => setVideoAvailable(false)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/video/intro.mp4" type="video/mp4" />
        </video>

        {/* Controls overlay (active when video is ready) */}
        {videoAvailable && (
          <>
            {/* Tap for sound badge */}
            {muted && (
              <button
                onClick={toggleMute}
                className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-[#0F172A]/80 dark:bg-[#081321]/80 backdrop-blur-md text-[#78C6FF] text-[11px] font-semibold border border-[#78C6FF]/40 hover:bg-[#78C6FF] hover:text-[#0F172A] transition-all shadow-sm"
              >
                Tap for sound 🔊
              </button>
            )}

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-20">
              <button
                onClick={togglePlay}
                aria-label={playing ? "Pause video" : "Play video"}
                className="w-10 h-10 rounded-full bg-[#0F172A]/85 dark:bg-[#081321]/85 backdrop-blur-md flex items-center justify-center text-[#78C6FF] border border-[#78C6FF]/30 hover:bg-[#78C6FF] hover:text-[#0F172A] hover:border-transparent transition-all duration-200 shadow-sm"
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                onClick={toggleMute}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="w-10 h-10 rounded-full bg-[#0F172A]/85 dark:bg-[#081321]/85 backdrop-blur-md flex items-center justify-center text-[#78C6FF] border border-[#78C6FF]/30 hover:bg-[#78C6FF] hover:text-[#0F172A] hover:border-transparent transition-all duration-200 shadow-sm"
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
