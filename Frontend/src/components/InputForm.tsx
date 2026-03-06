import { useState, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface InputFormProps {
    onAnalyze: (text: string) => void;
    isLoading: boolean;
}

const MAX_CHARS = 6000;

export default function InputForm({ onAnalyze, isLoading }: InputFormProps) {
    const [text, setText] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const charCount = text.trim().length;
    const isOverLimit = charCount > MAX_CHARS;
    const canSubmit = charCount > 0 && !isOverLimit && !isLoading;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (canSubmit) {
            onAnalyze(text.trim());
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1 max-w-full">
            {/* Meta Bar */}
            <div className="flex justify-between items-end border-b-[4px] border-foreground pb-2 mono text-sm md:text-base font-bold uppercase transition-colors duration-200">
                <div className="flex items-center gap-3">
                    <span className="bg-foreground text-background px-3 py-1 whitespace-nowrap border-[2px] border-foreground shadow-[2px_2px_0_0_#FFF]">BUFFER</span>
                    <span className="hidden sm:inline">RAW STRING INPUT</span>
                </div>
                <div className={isOverLimit ? "bg-[#FF0099] text-white px-3 py-1 border-[2px] border-foreground" : "bg-white border-[2px] border-foreground px-3 py-1"}>
                    {charCount} / {MAX_CHARS} BYTES
                </div>
            </div>

            {/* Textarea */}
            <div className="relative flex-1 flex flex-col min-h-[150px]">
                <Textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="PASTE TEXT PAYLOAD..."
                    disabled={isLoading}
                    className="flex-grow textarea-neo text-lg font-mono leading-relaxed"
                />
            </div>

            {/* Warning */}
            {isOverLimit && (
                <div className="bg-[#FF0099] text-white mono p-4 border-[6px] border-foreground shadow-[8px_8px_0_0_#111] uppercase font-black text-xl select-none flex gap-4 items-center">
                    <span className="text-4xl">⚠️</span>
                    <span>OVERFLOW ERR: MAX CAPACITY EXCEEDED. MUST TRUNCATE.</span>
                </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t-[6px] border-foreground w-full flex-shrink-0">
                {text.length > 0 && (
                    <Button
                        type="button"
                        onClick={() => { setText(""); textareaRef.current?.focus(); }}
                        disabled={isLoading}
                        className="hidden sm:flex brutal-button bg-white hover:bg-[#EAE6DF] text-foreground py-6 text-xl flex-1 max-w-[200px]"
                    >
                        PURGE
                    </Button>
                )}
                <Button
                    type="submit"
                    disabled={!canSubmit}
                    className={`brutal-button bg-[#0033FF] hover:bg-[#0022AA] text-white text-xl py-6 flex-grow ${isLoading ? 'animate-pulse' : ''}`}
                >
                    {isLoading ? "[ ANALYZING PAYLOAD ]" : "EXECUTE ANALYSIS_"}
                </Button>
            </div>
        </form>
    );
}
