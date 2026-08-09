import { FC } from 'react';

interface Suggestion {
    icon: string;
    text: string;
    message: string;
}

interface ChatSuggestionsProps {
    suggestions: Suggestion[];
    onSuggestionClick: (message: string) => void;
}

const ChatSuggestions: FC<ChatSuggestionsProps> = ({ suggestions, onSuggestionClick }) => {
    return (
        <div className="chatbot-suggestions">
            {suggestions.map((s, i) => (
                <div
                    key={i}
                    className="suggestion"
                    onClick={() => onSuggestionClick(s.message)}
                >
                    {s.icon} {s.text}
                </div>
            ))}
        </div>
    );
};

export default ChatSuggestions;
