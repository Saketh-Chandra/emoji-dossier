import type { AnalysisResult, Sentiment } from "@/services/api";
import { Check, X, CircleSlash } from "lucide-react";

interface ResultsDisplayProps {
    result: AnalysisResult;
}

function SentimentBadge({ sentiment }: { sentiment: Sentiment }) {
    const config = {
        Positive: { color: "bg-[#00FF66]", icon: <Check className="w-16 h-16" strokeWidth={3} /> },
        Neutral: { color: "bg-[#FFEA00]", icon: <CircleSlash className="w-16 h-16" strokeWidth={3} /> },
        Negative: { color: "bg-[#FF0099]", icon: <X className="w-16 h-16 text-white" strokeWidth={3} /> },
    };

    const style = config[sentiment] || config.Neutral;
    const textColor = sentiment === "Negative" ? "text-white" : "text-foreground";

    return (
        <div className={`brutal-box ${style.color} ${textColor} p-8 flex items-center justify-between shadow-[8px_8px_0_0_#111] shrink-0 min-w-[300px]`}>
            <div className="flex flex-col">
                <span className="mono text-sm font-black uppercase tracking-widest border-b-[4px] border-current pb-2 mb-4 w-fit">
                    BIAS_DETECTED
                </span>
                <span className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none inline-block">
                    {sentiment}
                </span>
            </div>
            <div className="ml-6 border-[6px] border-current p-2 rotate-12">
                {style.icon}
            </div>
        </div>
    );
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
    const summaryLines = result.summary
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

    return (
        <div className="flex flex-col gap-12 lg:gap-16 py-8 px-6 lg:px-12 animate-in fade-in slide-in-from-bottom-8 duration-500 max-w-full">

            {/* Header */}
            <div className="border-b-[8px] border-foreground pb-6 flex flex-col md:flex-row justify-between md:items-end gap-6 relative">
                <div className="absolute top-0 right-0 mono text-xl font-bold bg-[#FFEA00] border-[4px] border-foreground px-4 py-2 rotate-3 shadow-[4px_4px_0_0_#111]">
                    VALIDATED
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                    Output <br /> Dossier
                </h2>
                <div className="mono text-sm font-bold bg-foreground text-background px-4 py-2 inline-block max-w-max">
                    FILE_REF: {Math.random().toString(36).substring(2, 10).toUpperCase()}
                </div>
            </div>

            {/* Sentiment Block */}
            <section className="flex flex-col xl:flex-row gap-8 items-stretch">
                <SentimentBadge sentiment={result.sentiment} />
                <div className="flex-grow border-[4px] border-foreground p-6 bg-white shadow-[8px_8px_0_0_#111] flex flex-col justify-center">
                    <p className="mono font-bold uppercase text-xl mb-4 bg-foreground text-white px-3 py-1 inline-block w-max">
                        # ABSTRACT
                    </p>
                    <p className="text-xl md:text-3xl leading-snug font-medium">
                        The textual payload has been fully scanned. Subjective <span className="underline decoration-[4px] underline-offset-4 decoration-[#0033FF]">bias scoring executed</span> successfully.
                    </p>
                </div>
            </section>

            {/* Summary Block */}
            <section className="brutal-box bg-white border-[6px] border-foreground p-0 shadow-[12px_12px_0_0_#111]">
                <div className="bg-[#0033FF] text-white mono text-lg font-bold uppercase p-4 border-b-[6px] border-foreground flex justify-between items-center">
                    <span>:: CORE_SYNTHESIS ::</span>
                    <span className="hidden sm:inline bg-white text-foreground px-3 py-1 border-[2px] border-foreground border-solid">04_LINES_EXPECTED</span>
                </div>
                <div className="p-6 sm:p-12">
                    <ul className="space-y-8 sm:space-y-12">
                        {summaryLines.map((line, idx) => (
                            <li key={idx} className="flex gap-6 sm:gap-10 items-start group">
                                <span className="font-mono font-black text-5xl sm:text-6xl text-transparent [-webkit-text-stroke:2px_var(--foreground)] mt-[-4px]">
                                    0{idx + 1}
                                </span>
                                <p className="text-xl sm:text-2xl lg:text-3xl font-medium leading-[1.3] pt-1">
                                    {line}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Highlights Block */}
            <section>
                <div className="flex items-center gap-6 mb-8 border-b-[6px] border-foreground pb-6">
                    <h3 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter">
                        Extracted <span className="text-white [-webkit-text-stroke:2px_var(--foreground)]">Entities</span>
                    </h3>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch">
                    {result.highlights.map((h, idx) => (
                        <div
                            key={idx}
                            className="brutal-box border-[6px] border-foreground bg-white p-8 flex flex-col shadow-[8px_8px_0_0_#111] hover:shadow-[16px_16px_0_0_#FF3300] hover:-translate-y-2 hover:-translate-x-2 transition-all"
                        >
                            <div className="text-6xl sm:text-7xl mb-6 p-6 border-[6px] border-foreground inline-block self-start bg-[#FFEA00] text-black shadow-[6px_6px_0_0_#111] select-none -rotate-2">
                                {h.emoji}
                            </div>
                            <p className="font-mono text-xl md:text-2xl leading-relaxed flex-grow font-bold py-6 border-y-[6px] border-foreground border-dashed my-4">
                                "{h.sentence}"
                            </p>
                            <div className="mt-8 pt-4 mono text-base font-bold uppercase flex justify-between tracking-widest bg-foreground text-white px-4 py-2">
                                <span>REF_0{idx + 1}</span>
                                <span className="text-[#00FF66]">VERIFIED_MATCH</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}
