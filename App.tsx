
import React, { useState, useCallback, useMemo } from 'react';
import type { FormState, FinalOutputSegment } from './types';
import { generateScript, analyzeCharacters, generatePrompts } from './services/geminiService';
import { parseFinalOutput } from './utils/parser';

import InputForm from './components/InputForm';
import ScriptDisplay from './components/ScriptDisplay';
import CharacterProfileDisplay from './components/CharacterProfileDisplay';
import FinalOutputDisplay from './components/FinalOutputDisplay';
import Spinner from './components/Spinner';

const App: React.FC = () => {
    const [formState, setFormState] = useState<FormState>({
        idea: '',
        styles: 'Cinematic, Realistic, Hyper-detailed, 8k, highly detailed textures',
        additionalReqs: '',
        language: 'Tiếng Việt',
        numSegments: 3,
    });

    const [script, setScript] = useState<string[]>([]);
    const [characterProfiles, setCharacterProfiles] = useState<string>('');
    const [isProfileVisible, setIsProfileVisible] = useState<boolean>(false);
    const [finalOutput, setFinalOutput] = useState<FinalOutputSegment[]>([]);
    const [loadingState, setLoadingState] = useState<{ [key: string]: boolean }>({
        script: false,
        characters: false,
        prompts: false,
    });
    const [error, setError] = useState<string | null>(null);

    const isLoading = useMemo(() => Object.values(loadingState).some(Boolean), [loadingState]);

    const handleFormSubmit = useCallback(async (currentFormState: FormState) => {
        setFormState(currentFormState);
        setLoadingState({ script: true, characters: false, prompts: false });
        setError(null);
        setScript([]);
        setCharacterProfiles('');
        setIsProfileVisible(false);
        setFinalOutput([]);

        try {
            const generatedScript = await generateScript(currentFormState);
            setScript(generatedScript);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra khi tạo kịch bản.');
            console.error(err);
        } finally {
            setLoadingState({ script: false, characters: false, prompts: false });
        }
    }, []);

    const handleAnalyzeCharacters = useCallback(async () => {
        if (script.length === 0) return;
        setLoadingState(prev => ({ ...prev, characters: true }));
        setError(null);

        try {
            const profiles = await analyzeCharacters(script, formState.language);
            setCharacterProfiles(profiles);
            setIsProfileVisible(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra khi phân tích nhân vật.');
            console.error(err);
        } finally {
            setLoadingState(prev => ({ ...prev, characters: false }));
        }
    }, [script, formState.language]);

    const handleGeneratePrompts = useCallback(async () => {
        if (script.length === 0 || !characterProfiles) return;
        setLoadingState(prev => ({ ...prev, prompts: true }));
        setError(null);

        try {
            const rawOutput = await generatePrompts(formState, script, characterProfiles);
            const parsed = parseFinalOutput(rawOutput, formState.language);
            setFinalOutput(parsed);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra khi tạo lời dẫn và gợi ý.');
            console.error(err);
        } finally {
            setLoadingState(prev => ({ ...prev, prompts: false }));
        }
    }, [formState, script, characterProfiles]);
    
    const resetApp = () => {
        setScript([]);
        setCharacterProfiles('');
        setIsProfileVisible(false);
        setFinalOutput([]);
        setError(null);
        setLoadingState({ script: false, characters: false, prompts: false });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
                <header className="text-center mb-10">
                    <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-semibold tracking-wide uppercase">
                        GV: VANHA.ZALO: 0907781595
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 tracking-tight">
                        TRÌNH TẠO KỊCH BẢN & ĐỒNG NHẤT NHÂN VẬT
                    </h1>
                    <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
                        Tạo kịch bản chuyên nghiệp và duy trì tính nhất quán nhân vật trong mọi khung hình với AI.
                    </p>
                </header>

                <div className="max-w-5xl mx-auto space-y-10">
                    {script.length === 0 && !loadingState.script && (
                        <InputForm
                            initialState={formState}
                            onSubmit={handleFormSubmit}
                            isLoading={loadingState.script}
                        />
                    )}
                    
                    {loadingState.script && <Spinner message="AI đang thiết kế kịch bản cho bạn..." />}

                    {error && (
                         <div className="bg-red-900/40 border border-red-700/50 text-red-200 px-6 py-4 rounded-2xl animate-fade-in" role="alert">
                            <div className="flex items-center gap-3">
                                <i className="fas fa-exclamation-triangle text-red-500 text-xl"></i>
                                <div>
                                    <strong className="font-bold">Lỗi hệ thống: </strong>
                                    <span className="block sm:inline">{error}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {script.length > 0 && (
                        <ScriptDisplay 
                            script={script} 
                            onScriptChange={setScript}
                            onAnalyze={handleAnalyzeCharacters} 
                            isLoading={loadingState.characters}
                            profilesExist={isProfileVisible}
                            onReset={resetApp}
                        />
                    )}

                    {loadingState.characters && <Spinner message="Đang phân tích và trích xuất hồ sơ nhân vật..." />}

                    {isProfileVisible && (
                        <CharacterProfileDisplay 
                            profiles={characterProfiles} 
                            onProfileChange={setCharacterProfiles}
                            onGenerate={handleGeneratePrompts} 
                            isLoading={loadingState.prompts}
                            promptsExist={finalOutput.length > 0}
                        />
                    )}
                    
                    {loadingState.prompts && <Spinner message="Đang tạo lời dẫn và đồng bộ nhân vật vào prompt..." />}

                    {finalOutput.length > 0 && (
                        <FinalOutputDisplay segments={finalOutput} />
                    )}
                </div>
            </main>

            <footer className="py-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                <div className="container mx-auto px-4">
                    <p className="mb-2">© 2024 AI Video Script Generator</p>
                    <p className="font-medium text-gray-400">Giảng viên hướng dẫn: <span className="text-purple-400">VANHA.ZALO: 0907781595</span></p>
                </div>
            </footer>
        </div>
    );
};

export default App;
