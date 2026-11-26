import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { Box } from '@mui/material'
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

const ChatWindow = () => {
    const messages = useSelector((state) => state.chat.messages)
    const bottomRef = useRef(null)

    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages]);

    return (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ flex: 1, overflow: 'auto', p: 3 }}>
                {messages.map((message) => (
                    <MessageBubble key={message.id} role={message.role} content={message.content} />
                ))}
                <div ref={bottomRef} />
            </Box>
            <ChatInput />
        </Box>
    )
}

export default ChatWindow

