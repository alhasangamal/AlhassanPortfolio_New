import { FC, KeyboardEvent } from 'react';

interface ChatInputProps {
    language: 'en' | 'ar';
    inputMessage: string;
    setInputMessage: (msg: string) => void;
    onSendMessage: () => void;
    isTyping: boolean;
}

const ChatInput: FC<ChatInputProps> = ({
    language,
    inputMessage,
    setInputMessage,
    onSendMessage,
    isTyping
}) => {
    const handleKeyPress = (e: KeyboardEvent) => {
        if (e.key === 'Enter' && !isTyping && inputMessage.trim()) {
            onSendMessage();
        }
    };

    return (
        <div className="chatbot-input-container">
            <div className="input-group">
                <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={language === 'ar' ? 'اسأل عن المهارات، المشاريع، أو السيرة الذاتية...' : 'Ask about skills, projects, or CV...'}
                    disabled={isTyping}
                />
                <button
                    onClick={onSendMessage}
                    className="send-btn"
                    disabled={!inputMessage.trim() || isTyping}
                >
                    <span>{language === 'ar' ? 'إرسال' : 'Send'}</span>
                </button>
            </div>
        </div>
    );
};

export default ChatInput;
