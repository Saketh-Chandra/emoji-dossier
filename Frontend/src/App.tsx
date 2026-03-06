import { useState } from "react";
import { analyzeText } from "@/services/api";
import type { AnalysisResult } from "@/services/api";
import InputForm from "@/components/InputForm";
import ResultsDisplay from "@/components/ResultsDisplay";
import { AlertCircle, FileDigit } from "lucide-react";

type AppState = "idle" | "loading" | "success" | "error";

export default function App() {
  const [state, setState] = useState<AppState>("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleAnalyze = async (text: string) => {
    setState("loading");
    setResult(null);
    setErrorMessage("");

    try {
      const data = await analyzeText(text);
      setResult(data);
      setState("success");
      setTimeout(() => {
        document
          .getElementById("results-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { detail?: string } }; message?: string })
          ?.response?.data?.detail ??
        (err as { message?: string })?.message ??
        "SYS_ERR: UNKNOWN_EXCEPTION";
      setErrorMessage(message);
      setState("error");
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden border-[8px] border-foreground flex flex-col font-['Bricolage_Grotesque'] bg-background">
      {/* The marquee header was removed here */}

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Pane - Input */}
        <main className="pane-left bg-background p-6 lg:p-10 w-full lg:w-1/2 flex flex-col h-full overflow-y-auto flex-shrink-0 lg:flex-shrink">
          <header className="mb-4 lg:mb-6 border-b-[4px] border-foreground pb-4 relative flex-shrink-0">
            <div className="absolute top-0 right-0 bg-foreground text-background font-mono px-3 py-1 font-bold">
              SYS_INPUT_01
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6 mt-4">
              Data <br /> Ingestion <br /> Protocol
            </h1>
            <div className="bg-[#00FF66] border-[4px] border-foreground inline-block px-4 py-2 text-foreground font-black text-sm uppercase -rotate-2">
              UP_TO_2_PAGES_MAX
            </div>
          </header>

          <InputForm onAnalyze={handleAnalyze} isLoading={state === "loading"} />
        </main>

        {/* Right Pane - Output */}
        <aside className="pane-right bg-transparent w-full lg:w-1/2 border-t-[6px] lg:border-t-0 lg:border-l-[6px] border-foreground relative h-full overflow-y-auto" id="results-section">
          {state === "idle" && (
            <div className="placeholder-box h-full flex items-center justify-center p-6">
              <div className="placeholder-inner max-w-sm">
                <FileDigit className="w-16 h-16 mx-auto mb-6 text-foreground" strokeWidth={3} />
                <h2 className="text-4xl font-black uppercase mb-4 leading-none text-foreground">Awaiting <br /> Payload</h2>
                <div className="h-1 bg-foreground w-1/2 mx-auto my-4"></div>
                <p className="mono font-bold text-foreground">
                  ENTER STRING ARRAYS IN PANEL 01 AND EXECUTE PROTOCOL.
                </p>
              </div>
            </div>
          )}

          {state === "loading" && (
            <div className="h-full flex flex-col items-center justify-center p-10 border-[6px] border-foreground bg-brutal-yellow text-foreground shadow-[12px_12px_0px_0px_currentColor] min-h-[500px] rotate-[1deg]">
              <div className="text-[120px] mb-8 animate-[spin_2s_linear_infinite] leading-none">⚙️</div>
              <h2 className="text-5xl lg:text-7xl font-black uppercase mb-4 tracking-tighter">Processing</h2>
              <div className="w-full max-w-sm h-8 bg-white border-[4px] border-foreground relative overflow-hidden mt-6 shadow-[4px_4px_0_0_currentColor]">
                <div className="absolute inset-0 w-1/2 bg-foreground animate-[pulse_0.4s_ease-in-out_infinite]" />
              </div>
              <div className="bg-foreground text-brutal-yellow mt-8 px-6 py-2 font-mono text-xl font-bold uppercase tracking-widest">
                INFERENCE_ACTIVE
              </div>
            </div>
          )}

          {state === "error" && (
            <div className="h-full flex flex-col items-center justify-center p-10 border-[6px] border-foreground bg-[#FF0099] text-white shadow-[12px_12px_0px_0px_#111] min-h-[500px]">
              <AlertCircle className="w-32 h-32 mb-8 text-white" strokeWidth={3} />
              <h2 className="text-6xl font-black uppercase mb-6 tracking-tighter">Fatal Error</h2>
              <div className="bg-white text-foreground border-[4px] border-foreground p-6 transform -rotate-2 w-full max-w-md shadow-[8px_8px_0_0_#111]">
                <p className="mono font-bold text-center text-lg uppercase break-all">
                  ERROR: {errorMessage}
                </p>
                <div className="bg-foreground text-white mono font-bold text-sm text-center px-4 py-2 mt-4">
                  CHECK_API_CONNECTION_PORT_8000
                </div>
              </div>
            </div>
          )}

          {state === "success" && result && (
            <ResultsDisplay result={result} />
          )}
        </aside>
      </div>
    </div>
  );
}
