import React, { useState } from 'react';
import type { FormState } from '../types';
import { STYLE_PACKS, LANGUAGES } from '../constants';

interface InputFormProps {
    initialState: FormState;
    onSubmit: (formState: FormState) => void;
    isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ initialState, onSubmit, isLoading }) => {
    const [formState, setFormState] = useState<FormState>(initialState);
    
    const handleStylePackChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFormState(prevState => ({...prevState, styles: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formState);
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 md:p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="idea" className="block text-sm font-medium text-gray-300 mb-2">Ý tưởng video của bạn</label>
                    <textarea
                        id="idea"
                        rows={3}
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 placeholder-gray-500"
                        placeholder="VD: Một phi hành gia khám phá ra sự sống trên một hành tinh xa xôi..."
                        value={formState.idea}
                        onChange={(e) => setFormState({ ...formState, idea: e.target.value })}
                        required
                    />
                </div>
                
                <div className="space-y-4">
                     <div>
                        <label htmlFor="style-pack" className="block text-sm font-medium text-gray-300 mb-2">Chọn gói phong cách</label>
                        <select
                            id="style-pack"
                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
                            onChange={handleStylePackChange}
                            defaultValue=""
                        >
                            <option value="" disabled>Chọn một gói để điền tự động...</option>
                            {STYLE_PACKS.map(pack => (
                                <option key={pack.name} value={pack.value}>
                                    {pack.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="styles" className="block text-sm font-medium text-gray-300 mb-2">Phong cách video (hoặc tùy chỉnh)</label>
                        <textarea
                            id="styles"
                            rows={2}
                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 placeholder-gray-500"
                            placeholder="VD: Cinematic, Realistic, Hyper-detailed, 8k..."
                            value={formState.styles}
                            onChange={(e) => setFormState({ ...formState, styles: e.target.value })}
                            required
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="additionalReqs" className="block text-sm font-medium text-gray-300 mb-2">Yêu cầu bổ sung (tùy chọn)</label>
                    <input
                        type="text"
                        id="additionalReqs"
                        className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 placeholder-gray-500"
                        placeholder="VD: Sử dụng tông màu lạnh, hiệu ứng slow motion..."
                        value={formState.additionalReqs}
                        onChange={(e) => setFormState({ ...formState, additionalReqs: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="language" className="block text-sm font-medium text-gray-300 mb-2">Ngôn ngữ lời dẫn</label>
                        <select
                            id="language"
                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
                            value={formState.language}
                            onChange={(e) => setFormState({ ...formState, language: e.target.value })}
                        >
                            {LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="numSegments" className="block text-sm font-medium text-gray-300 mb-2">Số đoạn kịch bản (1 đoạn ≈ 32s video)</label>
                        <input
                            type="number"
                            id="numSegments"
                            min="1"
                            max="10"
                            className="w-full bg-gray-900/50 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
                            value={formState.numSegments}
                            onChange={(e) => setFormState({ ...formState, numSegments: parseInt(e.target.value, 10) })}
                        />
                    </div>
                </div>
                
                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={isLoading || !formState.styles}
                        className="w-full flex justify-center items-center bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Đang xử lý...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-magic mr-2"></i> Tạo kịch bản
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InputForm;