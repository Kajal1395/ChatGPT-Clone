import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Chip } from "@mui/material";
import MessageBubble from "../MessageBubble/MessageBubble";
import ChatInput from "../ChatInput/ChatInput";
import ChatHeader from '../ChatHeader/ChatHeader';
import { sendMessage } from "../../store/chatThunk";
import "./ChatWindow.css";

const SUGGESTIONS = [
    'Explain photosynthesis',
    'Compare React and Vue in a table',
    'Write a Python function to reverse a string',
    'Best laptop for gaming',
    'Give 5-day gym workout plan',
    'Top 5 mobile available in market'
];

const ChatWindow = () => {
    const dispatch = useDispatch()
    const { messages, isStreaming, error } = useSelector((state) => state.chat);
    const bottomRef = useRef(null);

    const visibleMessages = messages.filter((m) => m.content);
    const last = messages[messages.length - 1];
    const waiting =
        isStreaming && last && last.role === "assistant" && !last.content;

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="chat-window">
            <ChatHeader />
            <div className="chat-messages">
                {visibleMessages.length === 0 && !waiting && (
                    <div className="chat-empty">
                        <h2>How can I help you today?</h2>
                        <div className="chat-suggestions">{SUGGESTIONS.map((suggestion) => (
                            <Chip
                                key={suggestion}
                                label={suggestion}
                                variant="outlined"
                                clickable
                                disabled={isStreaming}
                                onClick={() => dispatch(sendMessage(suggestion))}
                            />
                        ))}</div>
                    </div>
                )}
                {visibleMessages.map((message) => (
                    <MessageBubble
                        key={message.id}
                        role={message.role}
                        content={message.content}
                    />
                ))}
                {waiting && <div className="chat-thinking">Thinking...</div>}
                <div ref={bottomRef} />
            </div>
            {
                error && (
                    <Alert severity="error" className="chat-error">
                        {error}
                    </Alert>
                )
            }
            <ChatInput />
        </div >
    );
};

export default ChatWindow;
