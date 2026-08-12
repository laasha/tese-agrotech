import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { ChatMessage, ImageFile, ToastContextType } from '../types';
import TeseIcon from './icons/TeseIcon';
import UserIcon from './icons/UserIcon';
import SendIcon from './icons/SendIcon';
import PaperclipIcon from './icons/PaperclipIcon';
import CameraIcon from './icons/CameraIcon';
import CameraCapture from './CameraCapture';
import XIcon from './icons/XIcon';
import InitialReportBubble from './InitialReportBubble';
import MicrophoneIcon from './icons/MicrophoneIcon';

const useSpeechRecognition = (onResult: (result: string) => void) => {
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn('Speech recognition not supported in this browser.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'ka-GE';
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setIsListening(false);
        };
        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            onResult(transcript);
        };

        recognitionRef.current = recognition;
    }, [onResult]);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            recognitionRef.current.start();
        }
    }, [isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
        }
    }, [isListening]);

    return { isListening, startListening, stopListening, isSupported: !!recognitionRef.current };
};


interface ChatProps {
    chatHistory: ChatMessage[];
    onSendMessage: (message: string, image: ImageFile | null) => Promise<void>;
    isLoading: boolean;
    addToast: ToastContextType['addToast'];
    onOpenReport: () => void;
}

const Chat: React.FC<ChatProps> = ({ chatHistory, onSendMessage, isLoading, addToast, onOpenReport }) => {
    const [message, setMessage] = useState('');
    const [imageFile, setImageFile] = useState<ImageFile | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const { isListening, startListening, stopListening, isSupported } = useSpeechRecognition(transcript => {
        setMessage(prev => (prev ? prev + ' ' : '') + transcript);
    });

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if ((!message.trim() && !imageFile) || isLoading) return;
        
        await onSendMessage(message.trim(), imageFile);
        
        // Clear inputs after sending
        setMessage('');
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const processImageFile = (file: File) => {
        if (file.size > 4 * 1024 * 1024) { // 4MB limit
            addToast('ფოტოს ზომა არ უნდა აღემატებოდეს 4MB-ს.', 'error');
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = (reader.result as string).split(',')[1];
            setImageFile({ base64: base64String, mimeType: file.type });
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processImageFile(e.target.files[0]);
        }
    };
    
    const handleCameraCapture = (capturedImage: ImageFile & { preview: string }) => {
        setImageFile({ base64: capturedImage.base64, mimeType: capturedImage.mimeType });
        setImagePreview(capturedImage.preview);
        setIsCameraOpen(false);
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const ChatBubble: React.FC<{ msg: ChatMessage }> = ({ msg }) => {
        const isUser = msg.role === 'user';
        const Icon = isUser ? UserIcon : TeseIcon;
        
        return (
            <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : ''}`}>
                {!isUser && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-[#3BAE4A]/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#2f8a3b] dark:text-[#65c372]" />
                    </div>
                )}
                <div className={`w-full max-w-md p-3 rounded-2xl ${isUser ? 'bg-[#3BAE4A] text-white rounded-br-lg' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-lg'}`}>
                    {msg.parts.map((part, index) => {
                        if (part.advice) {
                            return <InitialReportBubble key={index} advice={part.advice} shortText={part.text} addToast={addToast} onOpenReport={onOpenReport} />;
                        }
                        return (
                            <div key={index}>
                                {part.text && <p className="text-sm whitespace-pre-wrap">{part.text}</p>}
                                {part.inlineData && (
                                    <img src={`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`} alt="User upload" className="mt-2 rounded-lg max-h-48" />
                                )}
                            </div>
                        )
                    })}
                    <p className="text-xs opacity-70 mt-1.5 text-right">{new Date(msg.timestamp).toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                 {isUser && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </div>
                )}
            </div>
        );
    };

    return (
        <div id="chat-container-for-pdf" className="flex flex-col h-[60vh] bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                {chatHistory.map((msg, index) => <ChatBubble key={index} msg={msg} />)}
                {isLoading && (
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 dark:bg-[#3BAE4A]/20 flex items-center justify-center">
                            <TeseIcon className="w-6 h-6 text-[#2f8a3b] dark:text-[#65c372]" />
                        </div>
                        <div className="max-w-md p-3 rounded-2xl bg-gray-100 dark:bg-gray-700 rounded-bl-lg flex items-center gap-2">
                           <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                           <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                           <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>
            <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                {imagePreview && (
                    <div className="p-2 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <img src={imagePreview} alt="Preview" className="w-10 h-10 rounded-md object-cover" />
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-300">სურათი მზადაა</p>
                        </div>
                        <button onClick={removeImage} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                            <XIcon className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>
                )}
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" className="hidden" />
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="flex-shrink-0 p-2 text-gray-500 hover:text-[#3BAE4A] dark:text-gray-400 dark:hover:text-[#65c372] rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        <PaperclipIcon className="w-5 h-5"/>
                    </button>
                     <button type="button" onClick={() => setIsCameraOpen(true)} className="flex-shrink-0 p-2 text-gray-500 hover:text-[#3BAE4A] dark:text-gray-400 dark:hover:text-[#65c372] rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        <CameraIcon className="w-5 h-5"/>
                    </button>
                    <div className="relative flex-grow">
                        <input 
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={isListening ? 'გისმენთ...' : 'დაწერეთ შეტყობინება...'}
                            className="w-full bg-gray-100 dark:bg-gray-700 border-transparent rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#3BAE4A] pr-10"
                        />
                        {isSupported && (
                            <button type="button" onClick={isListening ? stopListening : startListening} className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-500 hover:text-[#3BAE4A]'}`}>
                                <MicrophoneIcon className="w-5 h-5"/>
                            </button>
                        )}
                    </div>
                    <button type="submit" disabled={(!message.trim() && !imageFile) || isLoading} className="p-2 rounded-full bg-[#3BAE4A] text-white disabled:bg-green-400 disabled:cursor-not-allowed hover:bg-[#2f8a3b] transition-colors">
                        <SendIcon className="w-5 h-5"/>
                    </button>
                </form>
            </div>
            {isCameraOpen && <CameraCapture onCapture={handleCameraCapture} onClose={() => setIsCameraOpen(false)} />}
        </div>
    );
};

export default Chat;