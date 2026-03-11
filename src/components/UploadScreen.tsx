import { useCallback, useRef, useState } from "react";

interface Props {
  onUpload: (file: File) => void;
}

export default function UploadScreen({ onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (file.type.startsWith("image/")) {
        onUpload(file);
      }
    },
    [onUpload],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Noise background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Logo */}
      <div className="relative z-10 text-center mb-10">
        <div className="inline-block bg-red-600 px-6 py-3 -rotate-3 shadow-lg mb-4">
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">
            激写！
          </h1>
        </div>
        <p className="text-yellow-400 text-2xl md:text-3xl font-black tracking-wider">
          熱愛メーカー
        </p>
        <p className="text-white/50 text-sm mt-3">
          あなたの写真が熱愛スクープに！
        </p>
      </div>

      {/* Upload area - viewfinder style */}
      <div
        className={`relative z-10 w-72 h-72 md:w-80 md:h-80 border-2 border-dashed rounded-lg cursor-pointer transition-all ${
          dragging
            ? "border-yellow-400 bg-yellow-400/10"
            : "border-white/30 hover:border-white/60"
        }`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {/* Corner brackets */}
        <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-white/60" />
        <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-white/60" />
        <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-white/60" />
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-white/60" />

        {/* Center crosshair */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl mb-3">📸</p>
            <p className="text-white/60 text-sm font-bold">
              写真をアップロード
            </p>
            <p className="text-white/30 text-xs mt-1">
              タップ or ドラッグ&ドロップ
            </p>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>

      {/* Footer */}
      <p className="relative z-10 text-white/20 text-xs mt-8">
        写真週刊誌 / 中吊り / ワイドショー / SNS の4パターン生成
      </p>
    </div>
  );
}
