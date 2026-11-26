import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { IconButton, TextField } from '@mui/material'
import SendIcon from '@mui/icons-material/Send';
import { sendMessage } from '../../store/chatThunk';
import './ChatInput.css';

const ChatInput = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch();
    const isStreaming = useSelector((state) => state.chat.isStreaming)

    const handleSend = () => {
        if (!text.trim() || isStreaming) return
        dispatch(sendMessage(text.trim()));
        setText('')
    }
    return (
        <div className='chat-input'>
            <TextField
                fullWidth size='small'
                placeholder='Type a message...'
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            < IconButton color='primary' onClick={handleSend} disabled={isStreaming}>
                <SendIcon />
            </IconButton>
        </div>
    )
}

export default ChatInput