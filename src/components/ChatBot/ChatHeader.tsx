import { FC } from 'react';

interface ChatHeaderProps {
    language: 'en' | 'ar';
    onClose: () => void;
    onMinimize: () => void;
    onClear: () => void;
}

const ChatHeader: FC<ChatHeaderProps> = ({ language, onClose, onMinimize, onClear }) => {
    return (
        <div className="chatbot-header">
            <div className="chatbot-info">
                <div className="chatbot-avatar">🤖</div>
                <div className="chatbot-details">
                    <div className="chatbot-name">{language === 'ar' ? 'مساعد الحسن' : 'Alhasan Assistant'}</div>
                    <div className="chatbot-status flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        {language === 'ar' ? 'متصل الآن' : 'Active Now'}
                    </div>
                </div>
            </div>
            <div className="chatbot-actions">
                <button
                    className="chatbot-action-btn"
                    onClick={onClear}
                    title={language === 'ar' ? 'مسح المحادثة' : 'Clear Chat'}
                >
                    🗑️
                </button>
                <button
                    className="chatbot-action-btn"
                    onClick={onMinimize}
                    title={language === 'ar' ? 'تصغير' : 'Minimize'}
                >
                    _
                </button>
                <button
                    className="chatbot-action-btn"
                    onClick={onClose}
                    title={language === 'ar' ? 'إغلاق' : 'Close'}
                >
                    ×
                </button>
            </div>
        </div>
    );
};

export default ChatHeader;
