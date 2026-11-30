import { useState } from "react";
import rehypeHightlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import "./MessageBubble.css";

function MessageBubble({ role, content }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch { }
    };
    return (
        <div className={`message-row ${role}`}>
            <div className={`bubble ${role}`}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHightlight]}>{content}</ReactMarkdown>
                {role === "assistant" && (
                    <div className="bubble-actions">
                        <Tooltip title={copied ? "Copied" : "Copy"}>
                            <IconButton size="small" onClick={handleCopy}>
                                {copied ? (
                                    <CheckIcon fontSize="inherit" />
                                ) : (
                                    <ContentCopyIcon fontSize="inherit" />
                                )}
                            </IconButton>
                        </Tooltip>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MessageBubble;
