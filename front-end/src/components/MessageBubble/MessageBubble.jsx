import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm'
import './MessageBubble.css';

function MessageBubble({ role, content }) {
    return (
        <div className={`message-row ${role}`}>
            <div className={`bubble ${role}`}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
        </div>
    )
}

export default MessageBubble