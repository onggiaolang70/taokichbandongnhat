
import React from 'react';

interface CharacterProfileDisplayProps {
    profiles: string;
    onProfileChange: (newProfiles: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
    promptsExist: boolean;
}

const CharacterProfileDisplay: React.FC<CharacterProfileDisplayProps> = ({ 
    profiles, 
    onProfileChange, 
    onGenerate, 
    isLoading, 
    promptsExist 
}) => {
    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 md:p-8 shadow-2xl animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-500">
                    <i className="fas fa-address-card mr-3"></i>Hồ sơ nhân vật
                </h2>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-green-400 bg-green-900/30 px-3 py-1 rounded-full border border-green-800 flex items-center">
                        <i className="fas fa-pen mr-2"></i>Có thể chỉnh sửa
                    </span>
                </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
                Bạn có thể chỉnh sửa chi tiết nhân vật bên dưới trước khi tạo lời dẫn để đảm bảo tính nhất quán.
            </p>

            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 focus-within:border-green-500/50 transition-colors duration-200">
                <textarea
                    className="w-full h-96 bg-gray-900 text-sm p-4 text-gray-300 font-mono leading-relaxed border-none focus:ring-0 focus:outline-none resize-y"
                    value={profiles}
                    onChange={(e) => onProfileChange(e.target.value)}
                    spellCheck={false}
                    placeholder="Hồ sơ nhân vật sẽ xuất hiện ở đây..."
                />
            </div>
            
            {!promptsExist && (
                <div className="mt-6 text-center">
                    <button
                        onClick={onGenerate}
                        disabled={isLoading || !profiles.trim()}
                        className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    >
                         {isLoading ? (
                             <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Đang tạo lời dẫn...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-film mr-2"></i>Tạo lời dẫn và gợi ý
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};

export default CharacterProfileDisplay;
