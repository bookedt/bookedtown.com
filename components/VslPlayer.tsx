"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

// 16:9 on wider screens, 4:5 on phones, where a wide video would be tiny.
const WIDE = { src: "/vsl/booked-town-vsl-wide.mp4", poster: "/vsl/poster-wide.jpg" };
const TALL = { src: "/vsl/booked-town-vsl.mp4", poster: "/vsl/poster.jpg" };

export default function VslPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [file, setFile] = useState<typeof WIDE | null>(null);
  const [sound, setSound] = useState(false);

  useEffect(() => { setFile(window.matchMedia("(min-width: 768px)").matches ? WIDE : TALL); }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !file) return;
    v.muted = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) void v.play().catch(() => {});
  }, [file]);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false; v.loop = false; v.currentTime = 0; v.controls = true;
    void v.play();
    setSound(true);
  };

  return (
    <div className="vp">
      {file && <video ref={ref} src={file.src} poster={file.poster} muted loop playsInline preload="metadata" aria-label="Video: how Booked Town works" />}
      {file && !sound && (
        <button type="button" className="vp-sound" onClick={start}>
          <span className="vp-ic"><Volume2 size={26} aria-hidden="true" /></span>
          <span><b>Tap for sound</b><small>Starts from the beginning</small></span>
        </button>
      )}
    </div>
  );
}
