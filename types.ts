export interface FormState {
    idea: string;
    styles: string;
    additionalReqs: string;
    language: string;
    numSegments: number;
}

export interface NarrationPromptPair {
    narration: string;
    videoPrompt: string;
}

export interface FinalOutputSegment {
    segmentTitle: string;
    originalScript: string;
    prompts: NarrationPromptPair[];
}