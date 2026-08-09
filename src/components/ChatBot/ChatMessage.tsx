import { FC } from 'react';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    type?: 'text' | 'quick_reply' | 'file';
    fileUrl?: string;
    fileName?: string;
}

interface ChatMessageProps {
    message: Message;
    language: 'en' | 'ar';
    formatTime: (date: Date) => string;
    formatMarkdown: (text: string) => string;
    onFileDownload: (url: string, name: string) => void;
}

const ChatMessage: FC<ChatMessageProps> = ({
    message,
    language,
    formatTime,
    formatMarkdown,
    onFileDownload
}) => {
    const isBot = message.sender === 'bot';

    return (
        <div className={`chatbot-message ${isBot ? 'chatbot-message-bot' : 'chatbot-message-user'}`}>
            <div className="chatbot-message-content">
                {message.type === 'file' ? (
                    <div className="chatbot-file-message">
                        <div
                            className="chatbot-message-text"
                            dangerouslySetInnerHTML={{ __html: formatMarkdown(message.text) }}
                        />
                        <button
                            className="chatbot-download-btn"
                            onClick={() => onFileDownload(message.fileUrl!, message.fileName!)}
                        >
                            📥 {language === 'ar' ? 'تحميل' : 'Download'}
                        </button>
                    </div>
                ) : (
                    <div
                        className="chatbot-message-text"
                        dangerouslySetInnerHTML={{ __html: formatMarkdown(message.text) }}
                    />
                )}
                <div className="chatbot-message-time">{formatTime(message.timestamp)}</div>
            </div>
        </div>
    );
};

export default ChatMessage;
