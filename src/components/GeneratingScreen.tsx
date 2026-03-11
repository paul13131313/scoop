import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

export default function GeneratingScreen({ onComplete }: Props) {
  const [flashCount, setFlashCount] = useState(0);

  useEffect(() => {
    // Play shutter sound with Web Audio API
    try {
      const audioCtx = new AudioContext();
      const playClick = (time: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = 4000;
        osc.type = "square";
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime + time);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audioCtx.currentTime + time + 0.02,
        );
        osc.start(audioCtx.currentTime + time);
        osc.stop(audioCtx.currentTime + time + 0.03);
      };
      playClick(0);
      playClick(0.3);
      playClick(0.6);
    } catch {
      // Audio not available
    }

    // Flash sequence
    const flashTimers = [0, 300, 600].map((delay, i) =>
      setTimeout(() => setFlashCount(i + 1), delay),
    );

    // Complete after animation
    const completeTimer = setTimeout(onComplete, 1800);

    return () => {
      flashTimers.forEach(clearTimeout);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="min-h-dvh flex items-center justify-center relative">
      {/* Flash overlays */}
      {[1, 2, 3].map(
        (n) =>
          flashCount >= n && (
            <div
              key={n}
              className="absolute inset-0 bg-white animate-flash z-50"
              style={{ animationDelay: `${(n - 1) * 0.3}s` }}
            />
          ),
      )}

      <div className="text-center z-10">
        <p className="text-6xl mb-6">📷</p>
        <p className="text-white font-black text-xl animate-blink">
          スクープ撮影中...
        </p>
        <div className="flex justify-center gap-1 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-red-500"
              style={{
                animation: "blink 1s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
