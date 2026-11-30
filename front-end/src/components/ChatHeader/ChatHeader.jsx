import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { exportAsJson, exportAsMarkdown } from "../../utils/exportChat";
import "./ChatHeader.css";

export default function ChatHeader() {
    const [anchor, setAnchor] = useState(null);
    const { items, activeId } = useSelector((state) => state.conversations);
    const { messages, isStreaming } = useSelector((state) => state.chat);
    const active = items.find((chat) => chat.id === activeId);

    const title = active ? active.title : "New Chat";
    const canExport = Boolean(active) && messages.length > 0 && !isStreaming;

    useEffect(() => {
        document.title = active ? active.title : 'ChatGPT Clone'
        return () => {
            document.title = 'ChatGPT Clone'
        }
    }, [active])

    const handleExport = (exporter) => {
        exporter(title, messages);
        setAnchor(null);
    };

    return (
        <div className="chat-header">
            <span className="chat-header-title">{title}</span>
            <Tooltip title="Export chat">
                <span>
                    <IconButton
                        size="small"
                        disabled={!canExport}
                        onClick={(e) => setAnchor(e.currentTarget)}
                    >
                        <DownloadIcon fontSize="small" />
                    </IconButton>
                </span>
            </Tooltip>
            <Menu
                anchorEl={anchor}
                open={Boolean(anchor)}
                onClose={() => setAnchor(null)}
            >
                <MenuItem onClick={() => handleExport(exportAsMarkdown)}>
                    {" "}
                    Export as Markdown
                </MenuItem>
                <MenuItem onClick={() => handleExport(exportAsJson)}>
                    {" "}
                    Export as JSON
                </MenuItem>
            </Menu>
        </div>
    );
}
