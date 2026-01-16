
import React, { useState } from 'react';

interface ScriptDisplayProps {
    script: string[];
    onScriptChange: (newScript: string[]) => void;
    onAnalyze: () => void;
    isLoading: boolean;
    profilesExist: boolean;
    onReset: () => void;
}

const ScriptDisplay: React.FC<ScriptDisplayProps> = ({ script, onScriptChange, onAnalyze, isLoading, profilesExist, onReset }) => {
    const [copyStatus, setCopyStatus] = useState('Sao chép kịch bản');

    const handleCopy = () => {
        const scriptText = script.join('\n\n');
        navigator.clipboard.writeText(scriptText).then(() => {
            setCopyStatus('Đã sao chép!');
            setTimeout(() => setCopyStatus('Sao chép kịch bản'), 2000);
        });
    };

    const handleDownload = () => {
        const scriptText = script.join('\n\n');
        const blob = new Blob([scriptText], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'kich-ban.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleSegmentChange = (index: number, value: string) => {
        const newScript = [...script];
        newScript[index] = value;
        onScriptChange(newScript);
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 md:p-8 shadow-2xl animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                        <i className="fas fa-scroll mr-3"></i>Kịch bản đã tạo
                    </h2>
                     <span className="text-xs font-medium text-cyan-400 bg-cyan-900/20 px-3 py-1 rounded-full border border-cyan-800/50 flex items-center">
                        <i className="fas fa-pen mr-2"></i>Có thể chỉnh sửa
                    </span>
                </div>
                
                <div className="flex items-center gap-2 w-full md:w-auto">
                     <button
                        onClick={handleCopy}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 text-sm bg-gray-700/60 text-gray-300 border border-gray-600 hover:bg-gray-600/60 px-3 py-2 rounded-lg transition-colors duration-200"
                        title="Sao chép toàn bộ kịch bản"
                    >
                        <i className={`fas ${copyStatus.includes('Đã') ? 'fa-check' : 'fa-copy'}`}></i>
                        <span className="md:hidden lg:inline">{copyStatus}</span>
                    </button>
                    <button
                        onClick={handleDownload}
                        className="text-gray-300 bg-gray-700/60 border border-gray-600 hover:bg-gray-600/60 w-10 h-10 flex items-center justify-center rounded-lg transition-colors duration-200"
                        title="Tải kịch bản (.txt)"
                    >
                        <i className="fas fa-download"></i>
                    </button>
                    <button
                        onClick={onReset}
                        className="text-gray-400 bg-gray-700/60 border border-gray-600 hover:bg-gray-600/60 hover:text-white transition-colors duration-200 w-10 h-10 flex items-center justify-center rounded-lg"
                        title="Bắt đầu lại"
                    >
                        <i className="fas fa-redo"></i>
                    </button>
                </div>
            </div>
            
            <p className="text-gray-400 text-sm mb-6">
                Xem lại và chỉnh sửa từng phân cảnh kịch bản bên dưới để đảm bảo nội dung chính xác trước khi tiếp tục.
            </p>

            <div className="space-y-6">
                {script.map((paragraph, index) => (
                    <div key={index} className="relative group">
                         <div className="absolute -top-3 left-4 bg-gray-800 text-xs font-bold text-cyan-500 px-3 py-1 rounded border border-gray-700 shadow-sm z-10 uppercase tracking-wider">
                            Đoạn {index + 1}
                        </div>
                        <textarea
                            value={paragraph}
                            onChange={(e) => handleSegmentChange(index, e.target.value)}
                             className="w-full bg-gray-900/50 text-gray-300 border border-gray-700 rounded-lg p-5 pt-7 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all duration-200 resize-y min-h-[140px] leading-relaxed hover:border-gray-600"
                             placeholder={`Nội dung kịch bản đoạn ${index + 1}...`}
                             spellCheck={false}
                        />
                    </div>
                ))}
            </div>

            {!profilesExist && (
                 <div className="mt-8 text-center">
                    <button
                        onClick={onAnalyze}
                        disabled={isLoading}
                        className="w-full md:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3.5 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 shadow-lg hover:shadow-cyan-500/25"
                    >
                        {isLoading ? (
                             <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Đang phân tích...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-user-check mr-2"></i>Phân tích nhân vật
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

export default ScriptDisplay;
