import axios from "axios";

export interface Highlight {
    sentence: string;
    emoji: string;
}

export type Sentiment = "Positive" | "Neutral" | "Negative";

export interface AnalysisResult {
    summary: string;
    sentiment: Sentiment;
    highlights: Highlight[];
}

export interface AnalyzeRequest {
    text: string;
}

const apiClient = axios.create({
    baseURL: "http://localhost:8000",
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 60000, // 60s — LLM calls can be slow
});

export async function analyzeText(text: string): Promise<AnalysisResult> {
    const response = await apiClient.post<AnalysisResult>("/api/analyze", {
        text,
    } satisfies AnalyzeRequest);
    return response.data;
}
