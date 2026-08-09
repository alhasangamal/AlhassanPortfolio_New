import { useState, useRef, useEffect, useCallback, useMemo, FC } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ChatHeader from './ChatBot/ChatHeader';
import MessageList from './ChatBot/MessageList';
import ChatSuggestions from './ChatBot/ChatSuggestions';
import ChatInput from './ChatBot/ChatInput';
import { generateSmartResponse, BotContext } from './ChatBot/chatbotLogic';
import './ChatBot/chatbot.css';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    type?: 'text' | 'quick_reply' | 'file';
    quickReplies?: string[];
    fileUrl?: string;
    fileName?: string;
}

interface ChatState {
    isOpen: boolean;
    isMinimized: boolean;
    isTyping: boolean;
    unreadCount: number;
    lastTopic: BotContext;
}

const ChatBot: FC = () => {
    const { language } = useLanguage();
    const [chatState, setChatState] = useState<ChatState>({
        isOpen: false,
        isMinimized: false,
        isTyping: false,
        unreadCount: 0,
        lastTopic: 'general'
    });

    const [inputMessage, setInputMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const handleToggleChat = useCallback(() => {
        setChatState(prev => {
            if (prev.isOpen && !prev.isMinimized) {
                return { ...prev, isOpen: false, isMinimized: false };
            }
            return { ...prev, isOpen: true, isMinimized: false, unreadCount: 0 };
        });
    }, []);

    const getGreeting = useCallback(() => {
        const hour = new Date().getHours();
        const isArabic = language === 'ar';
        let greeting = '';
        if (hour < 12) greeting = isArabic ? 'صباح الخير' : 'Good Morning';
        else if (hour < 18) greeting = isArabic ? 'طاب يومكم' : 'Good Afternoon';
        else greeting = isArabic ? 'مساء الخير' : 'Good Evening';

        return isArabic
            ? `${greeting}. أنا المساعد الافتراضي للمهندس الحسن جمال 🤖\n\nكيف يمكنني مساعدتكم اليوم؟ يمكنني تقديم معلومات حول:\n• خبراتي مهاراتي في تحليل البيانات\n• تفاصيل مشاريعي التقنية\n• مساري المهني وخبراتي العملية\n• توفير نسخة من سيرتي الذاتية`
            : `${greeting}. I am the virtual assistant for Alhasan Gamal 🤖\n\nHow may I assist you today? I can provide detailed information regarding:\n• Data science and analytics expertise\n• Technical project portfolio\n• Professional experience and career path\n• Curriculum vitae for your review`;
    }, [language]);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: getGreeting(),
            sender: 'bot',
            timestamp: new Date()
        }
    ]);

    useEffect(() => {
        setMessages(prev => {
            if (prev.length === 1 && prev[0].id === '1') {
                return [{ ...prev[0], text: getGreeting() }];
            }
            return prev;
        });
    }, [getGreeting]);

    // Smart Auto-Open
    useEffect(() => {
        const checkTimeTrigger = () => {
            const lastOpen = localStorage.getItem('chatbot_last_auto_open');
            const now = Date.now();
            const twelveHours = 12 * 60 * 60 * 1000;

            if (!lastOpen || (now - parseInt(lastOpen) > twelveHours)) {
                const timer = setTimeout(() => {
                    if (!chatState.isOpen) {
                        setChatState(prev => ({ ...prev, unreadCount: 1 }));
                        localStorage.setItem('chatbot_last_auto_open', now.toString());
                    }
                }, 45000);
                return () => clearTimeout(timer);
            }
        };
        checkTimeTrigger();
    }, [chatState.isOpen]);

    const suggestions = useMemo(() => ({
        en: [
            { icon: '📄', text: 'Download CV', message: 'I want to download your CV' },
            { icon: '📊', text: 'Data Skills', message: 'What are your data analysis skills?' },
            { icon: '💼', text: 'Experience', message: 'Tell me about your work experience' },
            { icon: '🚀', text: 'Projects', message: 'Show me your projects' },
            { icon: '📞', text: 'Contact', message: 'How to contact you?' },
        ],
        ar: [
            { icon: '📄', text: 'تحميل السيرة', message: 'أريد تحميل سيرتك الذاتية' },
            { icon: '📊', text: 'مهارات البيانات', message: 'ما هي مهاراتك في تحليل البيانات؟' },
            { icon: '💼', text: 'الخبرة', message: 'أخبرني عن خبرتك العملية' },
            { icon: '🚀', text: 'المشاريع', message: 'اعرض لي مشاريعك' },
            { icon: '📞', text: 'اتصال', message: 'كيف يمكنني التواصل معك؟' },
        ]
    }), []);

    const formatMarkdown = useCallback((text: string) => {
        return text
            .split('\n')
            .map(line => {
                const trimmed = line.trim();
                if (trimmed === '') return '<br>';

                // Headers
                if (line.startsWith('## ')) return `<h3 class="chatbot-message-title">${line.replace('## ', '')}</h3>`;

                // Bold lines (emphasized titles)
                if (line.startsWith('**') && line.endsWith('**')) return `<strong class="chatbot-message-strong block mb-1 text-primary-300 font-semibold">${line.replace(/\*\*/g, '')}</strong>`;

                // List Items (including new icons as bullets)
                const listMarkers = /^[•▫️✅📧📞-]\s*/;
                if (listMarkers.test(trimmed)) {
                    return `<div class="chatbot-message-list-item flex gap-2 items-start py-0.5">
                        <span class="text-primary-400 shrink-0">${trimmed.match(listMarkers)?.[0].trim() || '•'}</span>
                        <span>${trimmed.replace(listMarkers, '').replace(/\*\*(.*?)\*\*/g, '<strong class="chatbot-message-strong text-primary-200 font-medium">$1</strong>')}</span>
                    </div>`;
                }

                // Inline bolding
                if (line.includes('**')) {
                    return line.replace(/\*\*(.*?)\*\*/g, '<strong class="chatbot-message-strong text-primary-200 font-semibold">$1</strong>');
                }

                // Links
                if (line.includes('[') && line.includes('](')) {
                    return line.replace(/\[(.*?)\]\((.*?)\)/g, `<a href="$2" class="chatbot-download-link text-primary-400 hover:text-primary-300 underline" target="_blank">$1</a>`);
                }

                return `<p class="mb-2 leading-relaxed">${line}</p>`;
            })
            .join('');
    }, []);

    const generateBotResponse = useCallback((userMessage: string) => {
        const res = generateSmartResponse(userMessage, chatState.lastTopic, language as 'en' | 'ar');
        setChatState(prev => ({ ...prev, lastTopic: res.topic }));
        return res;
    }, [language, chatState.lastTopic]);

    const handleSendMessage = useCallback(async (messageText?: string) => {
        const text = messageText || inputMessage;
        if (!text.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), text, sender: 'user', timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInputMessage('');
        setChatState(prev => ({ ...prev, isTyping: true }));

        const delay = Math.min(Math.max(text.length * 15, 800), 1500);
        setTimeout(() => {
            const res = generateBotResponse(text);
            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: res.text,
                sender: 'bot',
                timestamp: new Date(),
                type: (res.type as any) || 'text',
                fileUrl: res.fileUrl,
                fileName: res.fileName
            };
            setMessages(prev => [...prev, botMsg]);
            setChatState(prev => ({ ...prev, isTyping: false }));
        }, delay);
    }, [inputMessage, generateBotResponse]);

    const handleFileDownload = useCallback((url: string, name: string) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, []);

    const formatTime = useCallback((date: Date) => {
        return date.toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' });
    }, [language]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <>
            <button
                onClick={handleToggleChat}
                className={`chatbot-toggle ${chatState.isOpen && !chatState.isMinimized ? 'chatbot-hidden' : ''}`}
                aria-label="Toggle Chat"
            >
                🤖 {chatState.unreadCount > 0 && <span className="notification-dot" />}
            </button>

            {chatState.isOpen && !chatState.isMinimized && (
                <div className="chatbot-container">
                    <ChatHeader
                        language={language as 'en' | 'ar'}
                        onClose={() => setChatState(prev => ({ ...prev, isOpen: false, isMinimized: false }))}
                        onMinimize={() => setChatState(prev => ({ ...prev, isMinimized: true }))}
                        onClear={() => setMessages([{ id: '1', text: getGreeting(), sender: 'bot', timestamp: new Date() }])}
                    />

                    <MessageList
                        messages={messages}
                        language={language as 'en' | 'ar'}
                        isTyping={chatState.isTyping}
                        messagesEndRef={messagesEndRef}
                        formatTime={formatTime}
                        formatMarkdown={formatMarkdown}
                        onFileDownload={handleFileDownload}
                    />

                    <ChatSuggestions
                        suggestions={suggestions[language as 'en' | 'ar']}
                        onSuggestionClick={handleSendMessage}
                    />

                    <ChatInput
                        language={language as 'en' | 'ar'}
                        inputMessage={inputMessage}
                        setInputMessage={setInputMessage}
                        onSendMessage={handleSendMessage}
                        isTyping={chatState.isTyping}
                    />
                </div>
            )}

            {chatState.isOpen && chatState.isMinimized && (
                <div className="chatbot-minimized" onClick={() => setChatState(prev => ({ ...prev, isMinimized: false }))}>
                    <div className="chatbot-minimized-content">
                        🤖 {language === 'ar' ? 'مساعد الحسن' : 'Alhasan Assistant'}
                        {chatState.unreadCount > 0 && <span className="chatbot-minimized-badge">{chatState.unreadCount}</span>}
                        <button className="chatbot-minimized-close" onClick={(e) => { e.stopPropagation(); setChatState(prev => ({ ...prev, isOpen: false, isMinimized: false })); }}>×</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatBot;
