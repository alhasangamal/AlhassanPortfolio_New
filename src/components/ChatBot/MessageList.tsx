import { FC, RefObject } from 'react';
import ChatMessage from './ChatMessage';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    type?: 'text' | 'quick_reply' | 'file';
    fileUrl?: string;
    fileName?: string;
}

interface MessageListProps {
    messages: Message[];
    language: 'en' | 'ar';
    isTyping: boolean;
    messagesEndRef: RefObject<HTMLDivElement>;
    formatTime: (date: Date) => string;
    formatMarkdown: (text: string) => string;
    onFileDownload: (url: string, name: string) => void;
}

const MessageList: FC<MessageListProps> = ({
    messages,
    language,
    isTyping,
    messagesEndRef,
    formatTime,
    formatMarkdown,
    onFileDownload
}) => {
    return (
        <div className="chatbot-messages">
            {messages.map((message) => (
                <ChatMessage
                    key={message.id}
                    message={message}
                    language={language}
                    formatTime={formatTime}
                    formatMarkdown={formatMarkdown}
                    onFileDownload={onFileDownload}
                />
            ))}

            {isTyping && (
                <div className="chatbot-message chatbot-message-bot">
                    <div className="chatbot-message-content">
                        <div className="chatbot-typing-indicator">
                            <span /><span /><span />
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessageList;
