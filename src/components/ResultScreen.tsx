import { useRef, useEffect, useState } from "react";
import { drawMagazine } from "./canvas/MagazineCanvas";
import { drawHangingAd } from "./canvas/HangingAdCanvas";
import { drawTVShow } from "./canvas/TVShowCanvas";
import { drawSNS } from "./canvas/SNSCanvas";

interface Props {
  image: HTMLImageElement;
  name: string;
  onRetry: () => void;
}

interface CanvasItem {
  label: string;
  emoji: string;
  filename: string;
  draw: (ctx: CanvasRenderingContext2D, img: HTMLImageElement, name: string) => void;
  width: number;
  height: number;
}

const canvasItems: CanvasItem[] = [
  { label: "写真週刊誌", emoji: "📰", filename: "gekisha_magazine.png", draw: drawMagazine, width: 1200, height: 800 },
  { label: "中吊り広告", emoji: "🚃", filename: "gekisha_ad.png", draw: drawHangingAd, width: 1000, height: 700 },
  { label: "ワイドショー", emoji: "📺", filename: "gekisha_tv.png", draw: drawTVShow, width: 1280, height: 720 },
  { label: "SNS話題", emoji: "📱", filename: "gekisha_sns.png", draw: drawSNS, width: 600, height: 1000 },
];

function CanvasCard({ item, image, name }: { item: CanvasItem; image: HTMLImageElement; name: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = item.width;
    canvas.height = item.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    item.draw(ctx, image, name);
    setReady(true);
  }, [item, image, name]);

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = item.filename;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="animate-fade-in mb-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{item.emoji}</span>
        <span className="text-white font-bold text-sm">{item.label}</span>
      </div>
      <div className="bg-white/5 rounded-xl overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-auto block"
          style={{ imageRendering: "auto" }}
        />
      </div>
      {ready && (
        <button
          onClick={handleSave}
          className="mt-2 w-full bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 rounded-xl transition-colors text-sm"
        >
          📸 保存
        </button>
      )}
    </div>
  );
}

export default function ResultScreen({ image, name, onRetry }: Props) {
  return (
    <div className="min-h-dvh px-4 py-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <p className="text-3xl mb-2">🔥</p>
        <h2 className="text-xl font-black text-white">スクープ完成！</h2>
        <p className="text-white/40 text-xs mt-1">
          4パターンの熱愛スクープ画像が完成しました
        </p>
      </div>

      {canvasItems.map((item) => (
        <CanvasCard key={item.filename} item={item} image={image} name={name} />
      ))}

      <div className="text-center mt-4 pb-8">
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white font-black py-3 px-8 rounded-xl transition-colors text-lg"
        >
          📷 もう一枚撮る
        </button>
      </div>
    </div>
  );
}
