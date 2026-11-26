import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import MessageBubble from '../MessageBubble/MessageBubble';
import ChatInput from '../ChatInput/ChatInput';
import './ChatWindow.css';

const ChatWindow = () => {
    const messages = useSelector((state) => state.chat.messages)
    const bottomRef = useRef(null)

    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages]);

    return (
        <div className='chat-window'>
            <div className='chat-messages'>
                {messages.map((message) => (
                    <MessageBubble key={message.id} role={message.role} content={message.content} />
                ))}
                <div ref={bottomRef} />
            </div>
            <ChatInput />
        </div>
    )
}

export default ChatWindow

