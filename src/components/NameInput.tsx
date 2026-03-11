import { useState } from "react";

interface Props {
  onSubmit: (name: string) => void;
}

export default function NameInput({ onSubmit }: Props) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    onSubmit(name.trim());
  };

  return (
    <div className="min-h-dvh flex items-center justify-center px-4">
      <div className="animate-fade-in bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-sm w-full text-center">
        <p className="text-3xl mb-4">🎤</p>
        <h2 className="text-xl font-black text-white mb-2">
          スクープ対象の名前は？
        </h2>
        <p className="text-white/40 text-xs mb-6">
          空欄の場合はランダムに決まります
        </p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) handleSubmit();
          }}
          placeholder="例: 田中太郎"
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 text-center text-lg font-bold outline-none focus:border-yellow-400 transition-colors"
        />
        <button
          onClick={handleSubmit}
          className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-black py-3 rounded-xl transition-colors text-lg"
        >
          📸 スクープ開始！
        </button>
      </div>
    </div>
  );
}
