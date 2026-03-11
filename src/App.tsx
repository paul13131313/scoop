import { useState, useCallback } from "react";
import UploadScreen from "./components/UploadScreen";
import NameInput from "./components/NameInput";
import GeneratingScreen from "./components/GeneratingScreen";
import ResultScreen from "./components/ResultScreen";
import { defaultNames } from "./data/headlines";
import { pick } from "./utils/randomPicker";

type Phase = "upload" | "name" | "generating" | "result";

export default function App() {
  const [phase, setPhase] = useState<Phase>("upload");
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState("");

  const handleUpload = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setImage(img);
        setPhase("name");
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleNameSubmit = useCallback((inputName: string) => {
    setName(inputName || pick(defaultNames));
    setPhase("generating");
  }, []);

  const handleGenerateComplete = useCallback(() => {
    setPhase("result");
  }, []);

  const handleRetry = useCallback(() => {
    setImage(null);
    setName("");
    setPhase("upload");
  }, []);

  return (
    <>
      {phase === "upload" && <UploadScreen onUpload={handleUpload} />}
      {phase === "name" && <NameInput onSubmit={handleNameSubmit} />}
      {phase === "generating" && (
        <GeneratingScreen onComplete={handleGenerateComplete} />
      )}
      {phase === "result" && image && (
        <ResultScreen image={image} name={name} onRetry={handleRetry} />
      )}
    </>
  );
}
