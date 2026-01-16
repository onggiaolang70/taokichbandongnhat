
import React, { useState } from 'react';
import type { FinalOutputSegment } from '../types';

interface FinalOutputDisplayProps {
    segments: FinalOutputSegment[];
}

const downloadTextFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

const FinalOutputDisplay: React.FC<FinalOutputDisplayProps> = ({ segments }) => {
    const [copyStatus, setCopyStatus] = useState('Sao chép kịch bản');

    const copyToClipboard = (text: string, label?: string) => {
        navigator.clipboard.writeText(text);
        if (label) alert(`Đã sao chép: ${label}`);
    };

    const getFullExportText = (): string => {
        return segments.map((segment, segIndex) => {
            const narrations = segment.prompts.map((p, promptIndex) => 
                `--- BƯỚC ${promptIndex + 1} ---\nLỜI DẪN: ${p.narration}\nPROMPT: ${p.videoPrompt}`
            ).join('\n\n');
            return `PHÂN CẢNH ${segIndex + 1}\nKỊCH BẢN GỐC: ${segment.originalScript}\n\n${narrations}`;
        }).join('\n\n================================\n\n') + "\n\nGV HƯỚNG DẪN: VANHA.ZALO: 0907781595";
    };

    return (
        <div className="animate-fade-in space-y-10">
            <div className="text-center">
                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-500 mb-2">
                    <i className="fas fa-magic mr-3"></i>SIÊU PHẨM HOÀN THÀNH
                </h2>
                <p className="text-gray-400">Kết quả đã được tối ưu cho tính đồng nhất nhân vật.</p>
            </div>

            <div className="glass-panel rounded-3xl p-4 flex flex-wrap items-center justify-center gap-4 sticky top-4 z-50 shadow-2xl">
                <button onClick={() => downloadTextFile(getFullExportText(), 'kich-ban-full.txt')} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all transform hover:scale-105 active:scale-95 text-sm shadow-lg shadow-blue-900/40">
                    <i className="fas fa-cloud-download-alt"></i> Tải Full Kịch Bản
                </button>
                <button onClick={() => {
                    copyToClipboard(getFullExportText());
                    setCopyStatus('Đã sao chép toàn bộ!');
                    setTimeout(() => setCopyStatus('Sao chép kịch bản'), 2000);
                }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold transition-all transform hover:scale-105 active:scale-95 text-sm border border-gray-600">
                    <i className="fas fa-copy"></i> {copyStatus}
                </button>
            </div>

            <div className="space-y-12">
                {segments.map((segment, segIndex) => (
                    <div key={segIndex} className="glass-panel rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
                        <div className="bg-gradient-to-r from-gray-800/80 to-transparent p-8 border-b border-white/5">
                            <h3 className="text-2xl font-black text-white flex items-center gap-4">
                                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-sm">{segIndex + 1}</span>
                                {segment.segmentTitle}
                            </h3>
                            <div className="mt-4 p-5 rounded-2xl bg-black/30 border border-white/5 italic text-gray-400 leading-relaxed">
                                "{segment.originalScript}"
                            </div>
                        </div>
                        
                        <div className="p-8 space-y-8">
                            {segment.prompts.map((pair, promptIndex) => (
                                <div key={promptIndex} className="group relative">
                                    <div className="flex flex-col md:flex-row gap-6">
                                        <div className="md:w-1/3">
                                            <div className="flex items-center gap-2 text-purple-400 font-bold mb-2 uppercase text-xs tracking-widest">
                                                <i className="fas fa-microphone-alt"></i> Bước {segIndex + 1}.{promptIndex + 1} - Lời dẫn
                                            </div>
                                            <p className="text-gray-200 text-lg font-medium leading-snug">{pair.narration}</p>
                                        </div>
                                        <div className="md:w-2/3">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="text-emerald-400 font-bold uppercase text-xs tracking-widest flex items-center gap-2">
                                                    <i className="fas fa-code"></i> AI Video Prompt
                                                </div>
                                                <button 
                                                    onClick={() => copyToClipboard(pair.videoPrompt)}
                                                    className="text-gray-500 hover:text-white transition-colors text-xs flex items-center gap-1"
                                                >
                                                    <i className="fas fa-copy"></i> Copy Prompt
                                                </button>
                                            </div>
                                            <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 text-gray-400 text-sm font-mono leading-relaxed group-hover:border-emerald-500/50 transition-colors">
                                                {pair.videoPrompt}
                                            </div>
                                        </div>
                                    </div>
                                    {promptIndex < segment.prompts.length - 1 && (
                                        <div className="hidden md:block absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-gray-800">
                                            <i className="fas fa-chevron-down"></i>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-8 rounded-3xl border border-white/10 text-center">
                <p className="text-gray-400 mb-2">Bạn cần hỗ trợ thêm về kỹ thuật đồng nhất nhân vật?</p>
                <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    Liên hệ GV: VANHA.ZALO: 0907781595
                </div>
            </div>
        </div>
    );
};

export default FinalOutputDisplay;
