import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { Alert } from "@mui/material";
import MessageBubble from "../MessageBubble/MessageBubble";
import ChatInput from "../ChatInput/ChatInput";
import "./ChatWindow.css";

const ChatWindow = () => {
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
            <div className="chat-messages">
                {visibleMessages.length === 0 && !waiting && (
                    <div className="chat-empty">
                        <h2>How can I help you today?</h2>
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
            {error && (
                <Alert severity="error" className="chat-error">
                    {error}
                </Alert>
            )}
            <ChatInput />
        </div>
    );
};

export default ChatWindow;
