import type { FinalOutputSegment, NarrationPromptPair } from '../types';

/**
 * Parses a single block of text representing one script segment.
 * @param block The string block for one segment.
 * @param language The current language.
 * @returns A structured FinalOutputSegment object or null if parsing fails.
 */
const parseSingleBlock = (block: string, language: string): FinalOutputSegment | null => {
    const narrationTitle = language === 'Tiếng Việt' ? 'Lời dẫn chuyện' : 'Narration';
    const promptTitle = language === 'Tiếng Việt' ? 'Gợi ý video' : 'Video Prompt';
    const segmentTitle = language === 'Tiếng Việt' ? 'Đoạn' : 'Segment';

    const lines = block.trim().split('\n');
    
    // 1. Extract Segment Title
    const segmentTitleMatch = lines[0].match(new RegExp(`^(${segmentTitle} \\d+)`));
    if (!segmentTitleMatch) return null;
    const currentSegmentTitle = segmentTitleMatch[1];
    
    let content = lines.slice(1).join('\n');
    
    // 2. Extract Original Script
    const firstNarrationIndex = content.indexOf(narrationTitle);
    if (firstNarrationIndex === -1) return null;
    
    const originalScript = content.substring(0, firstNarrationIndex).trim();
    content = content.substring(firstNarrationIndex);

    // 3. Extract Prompt Pairs using regex to handle multiline content
    const prompts: NarrationPromptPair[] = [];
    const narrationRegex = new RegExp(`^${narrationTitle} \\d+\\.\\d+`, 'm');
    const promptTitleRegex = new RegExp(`^${promptTitle}`, 'm');
    
    const narrationSections = content.split(narrationRegex).filter(s => s.trim());

    for (const section of narrationSections) {
        // Each section should contain the narration text and the video prompt
        const promptParts = section.split(promptTitleRegex);
        if (promptParts.length < 2) continue;

        const narration = promptParts[0].trim();
        const videoPrompt = promptParts[1].trim();

        if (narration && videoPrompt) {
            prompts.push({ narration, videoPrompt });
        }
    }

    if (!originalScript || prompts.length === 0) return null;

    return {
        segmentTitle: currentSegmentTitle,
        originalScript: originalScript,
        prompts: prompts,
    };
};

/**
 * Parses the raw text output from the AI into a structured array of segments.
 * @param rawText The complete string from the Gemini API.
 * @param language The current language ('Tiếng Việt' or 'Tiếng Anh').
 * @returns An array of FinalOutputSegment objects.
 */
export const parseFinalOutput = (rawText: string, language: string): FinalOutputSegment[] => {
    const segmentTitle = language === 'Tiếng Việt' ? 'Đoạn' : 'Segment';
    // Use a positive lookahead `(?=...)` to split the text while keeping the delimiter
    const segmentRegex = new RegExp(`(?=${segmentTitle} \\d+)`, 'g');
    
    const segmentBlocks = rawText.split(segmentRegex).filter(s => s.trim().startsWith(segmentTitle));

    return segmentBlocks
        .map(block => parseSingleBlock(block, language))
        .filter((segment): segment is FinalOutputSegment => segment !== null);
};
